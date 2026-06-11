export type Roles = {
    uuid?: string | null;
    role_name?: string | null; 
    system_name?: string | null; 
    permission_uuid?: string[] | null;
}

export type Permissions = {
    uuid?: string | null;
    permission_code?: string | null;
    permission_name?: string | null;
    system_name?: string | null;
    page?: string | null;
}

export type GetRolesListReq = {
    role_name?: string | null;
}

export type GetRolesListRes = {
    uuid?: string | null;
    role_name?: string | null;
    system_name?: string | null;
    is_default?: string | null;
    updated_date?: string | null;
    created_date?: string | null;
    updated_by?: string | null;
    hospital_id?: number | null;
}