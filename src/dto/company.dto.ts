import { Company } from './../interfaces/company.interface';
export type CreateCompanyDTO = Pick<Company,'name' | 'cnpj'>
