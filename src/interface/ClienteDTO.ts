export interface ClienteDTO {
    idCliente? : number,
    nome: string,
    nascimento: number,
    cpf: string,
    telefone: string,
    situacao?: boolean
}