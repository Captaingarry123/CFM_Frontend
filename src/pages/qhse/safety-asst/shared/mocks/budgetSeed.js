// Safety Division demo data from the reference portal.
export const SAFETY_LEDGER_SEED = [
  {"n":1,"date":"08 Jan, 10:00","type":"ALLOCATE","line":"S-LSA","amt":80000,"ref":"ALC-2026-001","by":"DPA","note":"H1 operating allocation"},
  {"n":2,"date":"08 Jan, 10:00","type":"ALLOCATE","line":"S-PPE","amt":35000,"ref":"ALC-2026-002","by":"DPA","note":"H1 operating allocation"},
  {"n":3,"date":"08 Jan, 10:00","type":"ALLOCATE","line":"S-TRN","amt":50000,"ref":"ALC-2026-003","by":"DPA","note":"H1 operating allocation"},
  {"n":4,"date":"08 Jan, 10:00","type":"ALLOCATE","line":"S-INS","amt":25000,"ref":"ALC-2026-004","by":"DPA","note":"H1 operating allocation"},
  {"n":5,"date":"08 Jan, 10:00","type":"ALLOCATE","line":"S-EMG","amt":20000,"ref":"ALC-2026-005","by":"DPA","note":"H1 operating allocation"},
  {"n":6,"date":"05 Apr, 11:40","type":"TOPUP","line":"S-LSA","amt":25000,"ref":"BTU-2026-003","by":"DPA","note":"Liferaft replacement before PSC"},
  {"n":7,"date":"31 Mar, 18:00","type":"PAY","line":"S-LSA","amt":61000,"ref":"FB-2026-Q1","by":"FIN","note":"Q1 paid invoices (Finance batch FB-2026-Q1)"},
  {"n":8,"date":"31 Mar, 18:00","type":"PAY","line":"S-PPE","amt":24000,"ref":"FB-2026-Q1","by":"FIN","note":"Q1 paid invoices (Finance batch FB-2026-Q1)"},
  {"n":9,"date":"31 Mar, 18:00","type":"PAY","line":"S-TRN","amt":38000,"ref":"FB-2026-Q1","by":"FIN","note":"Q1 paid invoices (Finance batch FB-2026-Q1)"},
  {"n":10,"date":"31 Mar, 18:00","type":"PAY","line":"S-INS","amt":21000,"ref":"FB-2026-Q1","by":"FIN","note":"Q1 paid invoices (Finance batch FB-2026-Q1)"},
  {"n":11,"date":"31 Mar, 18:00","type":"PAY","line":"S-EMG","amt":15000,"ref":"FB-2026-Q1","by":"FIN","note":"Q1 paid invoices (Finance batch FB-2026-Q1)"},
  {"n":12,"date":"07 Apr, 16:10","type":"COMMIT","line":"S-LSA","amt":28000,"ref":"BUD-2026-055","by":"DPA","note":"Liferaft 25p × 2 — replacement"},
  {"n":13,"date":"15 Apr, 09:30","type":"COMMIT","line":"S-LSA","amt":9000,"ref":"BUD-2026-057","by":"SM","note":"Fire extinguisher annual service — fleet"},
  {"n":14,"date":"18 Apr, 15:00","type":"COMMIT","line":"S-PPE","amt":4000,"ref":"BUD-2026-058","by":"SUPT","note":"Coveralls & chemical gloves"},
  {"n":15,"date":"03 Apr, 09:10","type":"COMMIT","line":"S-TRN","amt":6000,"ref":"BUD-2026-059","by":"SM","note":"Enclosed space rescue training — Manila (6 officers)"},
  {"n":16,"date":"10 Apr, 09:05","type":"COMMIT","line":"S-PPE","amt":620,"ref":"CLM-2026-011","by":"SM","note":"RETROSPECTIVE CLAIM — Gas-tight gloves — bought on company card (Rotterdam)"},
  {"n":17,"date":"15 Apr, 11:00","type":"PAY","line":"S-PPE","amt":620,"ref":"CLM-2026-011","by":"FIN","note":"Claim settled against PV-2026-198 — SET-2026-811","release":620}
];

export const SAFETY_SPEND_SEED = [
  {
    "id": "BUD-2026-055",
    "idx": 6,
    "vessel": "MV Crystal Bay",
    "title": "Liferaft 25p × 2 — replacement",
    "lineId": "S-LSA",
    "amt": 28000,
    "by": "FSO",
    "data": {
      "po": "PO-2026-455",
      "supplier": "Northstar Life-Saving",
      "just": "Two liferafts condemned at annual service (EQ-2026-051).",
      "quotes": [
        [
          "Northstar Life-Saving",
          "28000",
          "10 days"
        ],
        [
          "Harbour Survival Systems",
          "29400",
          "14 days"
        ]
      ],
      "committed": 28000
    },
    "hist": [
      [
        "FSO",
        "Raise spend request — $28,000",
        "06 Apr, 09:00"
      ],
      [
        "DPA",
        "Approve ≤ $50,000 — Approve",
        "07 Apr, 16:10"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-455",
        "09 Apr, 10:00"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "BUD-2026-057",
    "idx": 6,
    "vessel": "All",
    "title": "Fire extinguisher annual service — fleet",
    "lineId": "S-LSA",
    "amt": 9000,
    "by": "FSO",
    "data": {
      "po": "PO-2026-457",
      "supplier": "Marine Fire Services",
      "just": "Annual service due; 2 vessels flagged by PSC readiness.",
      "committed": 9000
    },
    "hist": [
      [
        "FSO",
        "Raise spend request — $9,000",
        "14 Apr, 10:20"
      ],
      [
        "SM",
        "Approve ≤ $15,000 (budget holder) — Approve",
        "15 Apr, 09:30"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-457",
        "16 Apr, 11:00"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "BUD-2026-058",
    "idx": 6,
    "vessel": "MT Pacific Star",
    "title": "Coveralls & chemical gloves",
    "lineId": "S-PPE",
    "amt": 4000,
    "by": "FSO",
    "data": {
      "po": "PO-2026-458",
      "supplier": "Seaguard PPE",
      "just": "Replacement after PPE audit.",
      "committed": 4000
    },
    "hist": [
      [
        "FSO",
        "Raise spend request — $4,000",
        "18 Apr, 08:40"
      ],
      [
        "SUPT",
        "Approve ≤ $5,000 (Safety Division lines) — Approve",
        "18 Apr, 15:00"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-458",
        "19 Apr, 10:00"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "BUD-2026-059",
    "idx": 7,
    "vessel": "All",
    "title": "Enclosed space rescue training — Manila (6 officers)",
    "lineId": "S-TRN",
    "amt": 6000,
    "by": "SUPT",
    "data": {
      "po": "PO-2026-459",
      "supplier": "Bayside Maritime Training",
      "recv_on": "2026-04-24",
      "recv_ok": "Service completed",
      "inv_no": "BMT-2231",
      "inv_amt": "5850",
      "pv_no": "PV-2026-201",
      "payee": "Bayside Maritime Training",
      "pay_method": "Bank transfer to supplier",
      "bank": "Demo Bank Manila",
      "acct_name": "Bayside Maritime Training Inc.",
      "acct_no": "000123456789",
      "swift": "DEMOPHMM",
      "pay_amt": "5850",
      "pay_by": "2026-05-05",
      "pv_decl": "I confirm the goods / service were received and this payment is due",
      "recv_notes": "6 officers completed; certificates issued.",
      "just": "CAPA from NM-2026-088.",
      "committed": 6000
    },
    "hist": [
      [
        "SUPT",
        "Raise spend request — $6,000",
        "02 Apr, 11:00"
      ],
      [
        "SM",
        "Approve ≤ $15,000 (budget holder) — Approve",
        "03 Apr, 09:10"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-459",
        "04 Apr, 10:00"
      ],
      [
        "SUPT",
        "Confirm receipt, upload invoice & prepare payment voucher — BMT-2231 $5,850 · PV-2026-201",
        "25 Apr, 16:30"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "BUD-2026-061",
    "idx": 1,
    "vessel": "MV Oceanic Pride",
    "title": "Portable gas detectors × 3",
    "lineId": "S-LSA",
    "amt": 3900,
    "by": "FSO",
    "data": {
      "supplier": "Gasline Instruments",
      "just": "Two detectors failed calibration (CAPA-2026-017).",
      "quotes": [
        [
          "Gasline Instruments",
          "3900",
          "5 days"
        ],
        [
          "Detecta Safety",
          "4150",
          "7 days"
        ]
      ]
    },
    "hist": [
      [
        "FSO",
        "Raise spend request — $3,900",
        "27 Apr, 10:00"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "BUD-2026-060",
    "idx": 2,
    "vessel": "MV Sea Venture",
    "title": "PPE replenishment — fleet",
    "lineId": "S-PPE",
    "amt": 6800,
    "by": "FSO",
    "data": {
      "supplier": "Seaguard PPE",
      "just": "Stock below minimum on 3 vessels.",
      "quotes": [
        [
          "Seaguard PPE",
          "6800",
          "7 days"
        ]
      ]
    },
    "hist": [
      [
        "FSO",
        "Raise spend request — $6,800",
        "26 Apr, 15:00"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-BUD"
  },
  {
    "id": "CLM-2026-011",
    "idx": 7,
    "vessel": "MT Pacific Star",
    "title": "Gas-tight gloves — bought on company card (Rotterdam)",
    "lineId": "S-PPE",
    "amt": 620,
    "by": "SUPT",
    "data": {
      "supplier": "Harbourside Safety Store",
      "paid_by": "Company card",
      "paid_on_claim": "2026-04-09",
      "why_retro": "Port requirement — pay on the spot",
      "just": "Gloves failed inspection the night before cargo ops; bought at the port shop.",
      "pv_no": "PV-2026-198",
      "payee": "Corporate card account",
      "pay_method": "Company card — already charged",
      "pay_amt": "620",
      "pay_by": "2026-04-20",
      "pv_decl": "I confirm the goods / service were received and this payment is due",
      "pay_ref": "SET-2026-811",
      "paid_on": "2026-04-15",
      "committed": 620,
      "paid": 620
    },
    "hist": [
      [
        "SUPT",
        "Submit claim with receipts, reason and payment voucher — $620",
        "09 Apr, 18:20"
      ],
      [
        "SM",
        "Approve claim ≤ $15,000 (budget holder) — Approve claim",
        "10 Apr, 09:05"
      ],
      [
        "FIN",
        "(demo) Settle — card reconciled — SET-2026-811",
        "15 Apr, 11:00"
      ],
      [
        "SYS",
        "Workflow complete — record closed",
        "15 Apr, 11:00"
      ]
    ],
    "status": "Closed",
    "wf": "WF-CLM"
  },
  {
    "id": "CLM-2026-012",
    "idx": 1,
    "vessel": "MV Crystal Bay",
    "title": "Galley fire extinguishers — emergency service by shore contractor (Singapore)",
    "lineId": "S-LSA",
    "amt": 2400,
    "by": "FSO",
    "data": {
      "supplier": "Lionport Fire Services",
      "paid_by": "Master — ship's cash",
      "paid_on_claim": "2026-04-27",
      "why_retro": "Detention risk — service needed before departure",
      "just": "Extinguishers past service date found during pre-PSC check (ESC-2026-018); Master paid the shore contractor in cash before the PSC inspection.",
      "rel": "ESC-2026-018",
      "pv_no": "PV-2026-200",
      "payee": "Master — ship's cash advance (MV Crystal Bay)",
      "pay_method": "Cash advance — settle",
      "pay_amt": "2400",
      "pay_by": "2026-05-02",
      "pv_decl": "I confirm the goods / service were received and this payment is due"
    },
    "hist": [
      [
        "FSO",
        "Submit claim with receipts, reason and payment voucher — $2,400 (entered for the Master)",
        "28 Apr, 09:40"
      ]
    ],
    "status": "In Progress",
    "wf": "WF-CLM"
  }
];
