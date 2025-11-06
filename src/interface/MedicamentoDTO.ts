export interface MedicamentoDTO {
    idMedicamento? : number,
    nome: string,
    fabricante: number,
    principio_ativo: string,
    data_validade: number,
    preco: number,
    situacao?: boolean
}