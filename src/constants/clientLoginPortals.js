/** Query param values for /client/login?portal=… — must match backend PORTAL_TO_CATEGORY keys */
export const CLIENT_LOGIN_PORTALS = [
    {
        id: 'hr-crewing',
        label: 'HR / Crewing',
        description: 'Crew planning, assignments and HR workflows',
        icon: 'groups',
    },
    {
        id: 'technical',
        label: 'Operational / Technical',
        description: 'Operations, technical and vessel engineering',
        icon: 'precision_manufacturing',
    },
    {
        id: 'finance',
        label: 'Finance',
        description: 'Payroll, billing and financial records',
        icon: 'account_balance',
    },
    {
        id: 'administration',
        label: 'QHSE Department',
        description: 'Quality, health, safety and environment workflows',
        icon: 'admin_panel_settings',
    },
    {
        id: 'warehouse',
        label: 'Warehouse',
        description: 'Inventory, spares and warehouse operations',
        icon: 'warehouse',
    },
    {
        id: 'purchasing',
        label: 'Purchasing Dept',
        description: 'Purchasing and procurement workflows',
        icon: 'shopping_cart',
    },
];

export function getPortalLabel(portalId) {
    return CLIENT_LOGIN_PORTALS.find((p) => p.id === portalId)?.label ?? 'Client';
}
