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
        label: 'Technical',
        description: 'Technical operations and vessel engineering',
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
        label: 'Administration',
        description: 'Company administration and settings',
        icon: 'admin_panel_settings',
    },
    {
        id: 'warehouse',
        label: 'Warehouse',
        description: 'Inventory, spares and warehouse operations',
        icon: 'warehouse',
    },
];

export function getPortalLabel(portalId) {
    return CLIENT_LOGIN_PORTALS.find((p) => p.id === portalId)?.label ?? 'Client';
}
