import * as XLSX from 'xlsx';

const cellStr = (v) => {
    if (v === null || v === undefined) return '';
    if (typeof v === 'number' && Number.isFinite(v)) return String(v);
    return String(v).trim();
};

const normFleet = (s) =>
    cellStr(s)
        .replace(/\u25b6|\u25ba/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();

/** Map header cell text to logical column key */
function headerToKey(h) {
    const x = cellStr(h).toLowerCase().replace(/\s+/g, ' ').trim().replace(/\./g, '');
    if (x.includes('vessel') && x.includes('type')) return 'vesselType';
    if (x === 'sfi code' || x === 'sfi') return 'sfi';
    if (x.includes('system') && x.includes('equipment')) return 'system';
    if (x.includes('part') && x.includes('name')) return 'partName';
    if (x.includes('part') && (x.includes('no') || x.includes('number'))) return 'partNo';
    if (x === 'unit') return 'unit';
    if (x.includes('critical')) return 'criticality';
    if (x.includes('min') && x.includes('stock')) return 'minStock';
    return null;
}

/** Strip emoji / bullets from criticality cell → Critical | Essential | Routine */
export function normalizeCriticality(raw) {
    const s = cellStr(raw)
        .replace(/[\uFE0F\u200d]/g, '')
        .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
        .replace(/[\u2600-\u27BF]/g, '')
        .trim();
    if (/critical/i.test(s)) return 'Critical';
    if (/essential/i.test(s)) return 'Essential';
    if (/routine/i.test(s)) return 'Routine';
    return 'Routine';
}

/** Map Excel unit → SparePart enum */
export function normalizeUnit(u) {
    const x = cellStr(u).toLowerCase();
    if (!x) return 'Pcs';
    if (x === 'pc' || x === 'pcs' || x === 'piece' || x === 'pieces') return 'Pcs';
    if (x === 'set' || x === 'kit') return 'Set';
    if (x === 'mtr' || x === 'm' || x === 'meter' || x === 'metre' || x === 'meters') return 'Mtr';
    if (x === 'kg' || x === 'kilogram' || x === 'kgs') return 'Kg';
    if (x === 'ltr' || x === 'l' || x === 'liter' || x === 'litre' || x === 'litres') return 'Ltr';
    return 'Pcs';
}

/**
 * Normalize SFI from Excel to match backend spare-part rules:
 * three-digit system root, optional dotted sub-codes (1–3 digits each, max two segments).
 * Preserves full codes like 871.01.02 instead of collapsing everything to the root.
 */
export function normalizeSfiCode(raw) {
    let s = cellStr(raw).replace(/,/g, '.').trim();
    if (!s) return '';
    const prefixMatch = s.match(/^(\d{3})\b/);
    if (!prefixMatch) {
        const loose = s.match(/(\d{3})/);
        return loose ? loose[1] : '';
    }
    const prefix = prefixMatch[1];
    let rest = s.slice(prefix.length);
    rest = rest.replace(/^[^\d.]+/, '');
    const bits = rest.split('.').filter(Boolean);
    const tail = [];
    for (const seg of bits.slice(0, 2)) {
        const clean = String(seg).trim();
        if (!clean || !/^\d{1,3}$/.test(clean)) break;
        tail.push(clean.length <= 2 ? clean.padStart(2, '0') : clean);
    }
    return tail.length ? `${prefix}.${tail.join('.')}` : prefix;
}

function rowIncludedByVesselType(excelVesselType, userFleetType, importAllVesselTypes) {
    const vt = normFleet(excelVesselType);
    if (!vt || vt.includes('SPARE PARTS')) return false;
    if (vt.startsWith('▶') || vt.startsWith('►') || vt.startsWith('?')) return false;
    if (importAllVesselTypes) return true;
    if (vt === 'ALL VESSELS' || vt === 'ALL VESSEL') return true;
    if (!userFleetType) return false;
    return vt === normFleet(userFleetType);
}

/**
 * Parse first worksheet of spare-parts Excel (DexCentral template).
 * @param {ArrayBuffer} buf
 * @param {{ fleetVesselType?: string, importAllVesselTypes?: boolean }} options — fleet match, or admin: all type sections
 * @returns {{ parts: object[], skipped: number, rowErrors: { row: number, reason: string }[] }}
 */
export function parseSparePartsExcelBuffer(buf, options = {}) {
    const { fleetVesselType, importAllVesselTypes = false } = options;
    const wb = XLSX.read(buf, { type: 'array' });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

    let headerIdx = -1;
    const col = {};

    for (let i = 0; i < Math.min(rows.length, 80); i++) {
        const row = rows[i];
        if (!Array.isArray(row)) continue;
        const keysFound = new Set();
        for (let j = 0; j < row.length; j++) {
            const key = headerToKey(row[j]);
            if (key && !keysFound.has(key)) {
                col[key] = j;
                keysFound.add(key);
            }
        }
        if (col.vesselType !== undefined && col.sfi !== undefined && col.partName !== undefined && col.partNo !== undefined) {
            headerIdx = i;
            break;
        }
    }

    if (headerIdx < 0) {
        throw new Error(
            'Could not find a header row with Vessel Type, SFI Code, Part Name, and Part No. Use the DexCentral spare parts Excel template.'
        );
    }

    const parts = [];
    const rowErrors = [];
    let skipped = 0;
    const seenPartNoInFile = new Set();

    const get = (row, k) => {
        const j = col[k];
        if (j === undefined) return '';
        return row[j];
    };

    for (let i = headerIdx + 1; i < rows.length; i++) {
        const row = rows[i];
        if (!Array.isArray(row)) continue;

        const vesselT = get(row, 'vesselType');
        const partName = cellStr(get(row, 'partName'));
        const partNo = cellStr(get(row, 'partNo'));
        const sfiRaw = get(row, 'sfi');

        if (!partName && !partNo) {
            skipped++;
            continue;
        }

        if (!rowIncludedByVesselType(vesselT, fleetVesselType, importAllVesselTypes)) {
            skipped++;
            continue;
        }

        const sfi = normalizeSfiCode(sfiRaw);
        if (!/^\d{3}(\.\d{1,3}){0,2}$/.test(sfi)) {
            skipped++;
            if (partName || partNo) rowErrors.push({ row: i + 1, reason: `Invalid or missing SFI code (${cellStr(sfiRaw)})` });
            continue;
        }

        if (!partName) {
            skipped++;
            rowErrors.push({ row: i + 1, reason: 'Missing part name' });
            continue;
        }
        if (!partNo) {
            skipped++;
            rowErrors.push({ row: i + 1, reason: 'Missing part number' });
            continue;
        }

        const partNoKey = partNo.slice(0, 40).trim().toLowerCase();
        if (seenPartNoInFile.has(partNoKey)) {
            skipped++;
            continue;
        }
        seenPartNoInFile.add(partNoKey);

        let minStock = Number(get(row, 'minStock'));
        if (!Number.isFinite(minStock)) minStock = 0;
        minStock = Math.max(0, Math.min(999, Math.round(minStock)));

        const system = cellStr(get(row, 'system'));
        const crit = normalizeCriticality(get(row, 'criticality'));
        const unit = normalizeUnit(get(row, 'unit'));

        parts.push({
            name: partName.slice(0, 120),
            partNumber: partNo.slice(0, 40),
            sfi,
            sfiDescription: system || 'Imported from Excel',
            unit,
            criticality: crit,
            minStock,
            onBoardQty: 0,
            reorderQty: Math.max(minStock, 1),
            leadTimeDays: 14,
            leadTimeDisplay: '2-4 wks',
            supplier: '',
            location: '',
            remarks: `Excel import · ${normFleet(vesselT) || 'VESSEL'}`
        });
    }

    return { parts, skipped, rowErrors: rowErrors.slice(0, 30) };
}
