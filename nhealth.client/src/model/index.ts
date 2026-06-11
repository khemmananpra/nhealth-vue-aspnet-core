// import { ColumnOptional } from "../components/DataTable";

export interface ResponseViewModel<T extends BaseViewModel = any> {
  excel_fail(excel_fail: any, arg1: string): unknown;
  data?: T;
  dataList?: T[];
  message?: string;

  result?: boolean;
  error?: string;
  statusCode?: number;
  paging?: PaginationViewModel;
}

export interface CriteriaViewModel<T = any> {
  currentPage?: number; //page
  itemPerPage?: number; //limit
  itemCount?: number;
  condition?: { [key: string]: any } | any;
  order?: { [key: string]: keyof { asc; desc } };
  orderBy?: keyof T;
  direction?: keyof { asc; desc };
}

export interface BaseViewModel {
  createdDate?: String;
  updatedDate?: String;
  createdBy?: String;
  updatedBy?: String;
}

export interface PaginationViewModel {
  currentPage?: number;
  itemCount?: number;
  itemPerPage?: number;
  totalItems?: number;
  totalPages?: number;
}

export interface UserViewModel {
  UserName?: string;
  UserID?: number;
  Project?: [
    {
      ProjectId: number;
      ApprovalLevleID: number;
    }
  ];
  iat?: any;
  exp?: any;
}

export interface UserAccountViewModel {
  is_authenticated: Boolean;
  access_token: string;
  message: string[];
}
