export function buildSfiIndexes(sfiData) {
  const sfiIndex = sfiData
    .filter((r) => r[0] === 'I' || r[0] === 'S')
    .map((r) => ({ code: r[1], uid: r[2], name: r[3], iso: r[4] || '' }));
  const groups = sfiData.filter((r) => r[0] === 'G');
  const majByG = {};
  const subByM = {};
  const itByS = {};

  sfiData.forEach((r) => {
    if (r[0] === 'M') {
      (majByG[r[1][0]] = majByG[r[1][0]] || []).push(r);
    } else if (r[0] === 'S') {
      const m = r[1].slice(0, 2);
      (subByM[m] = subByM[m] || []).push(r);
    } else if (r[0] === 'I') {
      const s = String(r[1]).split('.')[0];
      (itByS[s] = itByS[s] || []).push(r);
    }
  });

  return { sfiIndex, groups, majByG, subByM, itByS };
}

export function deptFromSFI(code, name) {
  const nm = (name || '').toLowerCase();
  const g = parseInt(String(code).charAt(0), 10);
  const sub = parseInt(String(code).replace(/[^0-9]/g, '').slice(0, 2), 10);

  if (/life|liferaft|lifeboat|rescue|epirb|sart|davit|muster/.test(nm)) return 'deck';
  if (/fire|co2|extinguish|sprinkler|hydrant|foam/.test(nm)) return 'deck';
  if (/galley|cater|provision|laundry|accommodation|sanitary|sewage|messroom|cabin|saloon/.test(nm)) {
    return 'catering';
  }
  if (/radar|gyro|ecdis|gps|gmdss|compass|autopilot|navigation|echo sounder|\bais\b|\bvdr\b|sonar|nautical|chart|loran|decca/.test(nm)) {
    return 'bridge';
  }
  if (/radio|antenna|telephone|communication|satellite|inmarsat/.test(nm)) return 'bridge';
  if (/switchboard|generator|alternator|transformer|converter|battery|electric|automation|cable|lighting|rectifier/.test(nm)) {
    return 'elec';
  }
  if (/steering|rudder|thruster|stabiliz/.test(nm)) return 'engine';
  if (/anchor|windlass|mooring|winch|capstan|\btow/.test(nm)) return 'deck';

  switch (g) {
    case 1:
      return 'shared';
    case 2:
      return 'deck';
    case 3:
      return 'deck';
    case 4:
      if (sub === 40) return 'engine';
      if (sub === 41 || sub === 42) return 'bridge';
      if (sub === 43) return 'deck';
      return 'deck';
    case 5:
      return 'catering';
    case 6:
      return 'engine';
    case 7:
      return 'engine';
    case 8:
      return 'elec';
    default:
      return 'shared';
  }
}

export function instanceCount(name) {
  const n = name.toLowerCase();
  if (/diesel engine|main engine|propulsion engine/.test(n)) return 4;
  if (/aux engine|auxiliary engine|generator engine|generating set/.test(n)) return 4;
  if (/radar/.test(n)) return 2;
  if (/purifier|separator|compressor|\bpump\b|fan|boiler|generator/.test(n)) return 2;
  return 1;
}

export function partsFor(name) {
  const n = name.toLowerCase();
  if (/engine/.test(n)) {
    return [
      'Cylinder unit #1',
      'Cylinder unit #2',
      'Cylinder unit #3',
      'Cylinder unit #4',
      'Cylinder unit #5',
      'Cylinder unit #6',
      'Crankshaft & main bearings',
      'Camshaft & drive',
      'Fuel injection pumps',
      'Fuel injectors',
      'Turbocharger',
      'Charge-air cooler',
      'LO pump',
      'Cooling-water pump',
      'Governor',
      'Starting-air system'
    ];
  }
  if (/radar/.test(n)) {
    return ['Antenna / scanner', 'Transceiver', 'Display / PPI', 'Processor unit', 'Power supply', 'Waveguide'];
  }
  if (/purifier|separator/.test(n)) {
    return ['Bowl / disc stack', 'Drive motor', 'Gear / worm', 'Feed pump', 'Heater', 'Control unit', 'Seal & gasket set'];
  }
  if (/\bpump\b/.test(n)) {
    return ['Casing', 'Impeller', 'Shaft', 'Mechanical seal', 'Bearings', 'Coupling', 'Drive motor'];
  }
  if (/compressor/.test(n)) {
    return ['Cylinder / valve plate', 'Piston', 'Crankshaft', 'Intercooler', 'Unloader', 'Drive motor', 'Pressure switch'];
  }
  if (/boiler/.test(n)) {
    return ['Burner', 'Furnace / tubes', 'Feed pump', 'Safety valve', 'Water-level control', 'Combustion control'];
  }
  if (/switchboard|generator|alternator/.test(n)) {
    return ['Circuit breaker', 'Busbar', 'AVR', 'Protection relay', 'Synchroniser', 'Metering'];
  }
  if (/steering/.test(n)) {
    return ['Hydraulic pump unit', 'Rams / actuators', 'Rudder stock bearing', 'Control & feedback', 'Relief valves'];
  }
  return ['Main assembly', 'Drive / actuator', 'Control unit', 'Sensor set', 'Mounting / housing'];
}

/** True when two SFI codes refer to the same equipment branch. */
export function sfiCodesMatch(a, b) {
  if (!a || !b) return false;
  const sa = String(a);
  const sb = String(b);
  return sa === sb || sa.startsWith(sb) || sb.startsWith(sa);
}
