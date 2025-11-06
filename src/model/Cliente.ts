import type { ClienteDTO } from "../interface/ClienteDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Cliente {

    private idCliente: number = 0;
    private nome: string;
    private nascimento: number;
    private cpf: string;
    private telefone: string;

    constructor(
        _nome: string,
        _nascimento: number,
        _cpf: string,
        _telefone: string
    ) {
        this.nome = _nome;
        this.nascimento = _nascimento;
        this.cpf = _cpf;
        this.telefone = _telefone
    }

    /**
    * Retorna o ID do cliente
    * @returns ID do cliente
    */
    public getIdCliente(): number {
        return this.idCliente;
    }

    /**
     * Atribui um ID ao cliente
     * @param idCliente novo ID
     */
    public setIdCliente(idCliente: number): void {
        this.idCliente = idCliente;
    }

    /**
    * Retorna o nome do cliente
    * @returns Nome do cliente
    */
    public getNome(): string {
        return this.nome;
    }

    /**
     * Atribui um nome ao cliente
     * @param nome novo nome do cliente
     */
    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getNascimento(): number {
        return this.nascimento;
    }

    /**
     * Atribui um nome ao cliente
     * @param nascimento
     */
    public setNascimento(nascimento: number): void {
        this.nascimento = nascimento;
    }

    /**
     * Retorna o CPF do cliente
     * @returns CPF do cliente
     */
    public getCpf(): string {
        return this.cpf;
    }

    /**
     * Atribui um CPF ao cliente
     * @param cpf novo CPF do cliente
     */
    public setCpf(cpf: string): void {
        this.cpf = cpf;
    }

    /**
     * Retorna o telefone do cliente
     * @returns Telefone do cliente
     */
    public getTelefone(): string {
        return this.telefone;
    }

    /**
     * Atribui um telefone ao cliente
     * @param telefone novo telefone do cliente
     */
    public setTelefone(telefone: string): void {
        this.telefone = telefone;
    }

    /**
        * Retorna os clientes cadastrados no banco de dados
        * @returns Lista com clientes cadastrados
        * @returns valor nulo em caso de erro na consulta
        */
    static async listarClientes(): Promise<Array<Cliente> | null> {
        try {
          
            let listaDeClientes: Array<Cliente> = [];

           
            const querySelectClientes = `SELECT * FROM clientes;`;
            const respostaBD = await database.query(querySelectClientes);

            respostaBD.rows.forEach((clienteBD) => {
                const novoCliente: Cliente = new Cliente(
                    clienteBD.nome,
                    clienteBD.nascimento,
                    clienteBD.cpf,
                    clienteBD.telefone
                );

                novoCliente.setIdCliente(clienteBD.id_cliente);

                listaDeClientes.push(novoCliente);
            });

            return listaDeClientes;
        } catch (error) {
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return null;
        }
    }

    static async cadastrarCliente(cliente: ClienteDTO): Promise<boolean> {
        try {
            const queryInsertCliente = `INSERT INTO clientes (nome, nascimento, cpf, telefone)
                                VALUES
                                ($1, $2, $3, $4)
                                RETURNING id_cliente;`;

            const respostaBD = await database.query(queryInsertCliente, [
                cliente.nome.toUpperCase(),
                cliente.nascimento, 
                cliente.cpf,                
                cliente.telefone           
            ]);

            if (respostaBD.rows.length > 0) {
                console.info(`Cliente cadastrado com sucesso. ID: ${respostaBD.rows[0].id_cliente}`);

                return true;
            }

            return false;
        } catch (error) {
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return false;
        }
    }

    static async listarCliente(idCliente: number): Promise<Cliente | null> {
        try{
            const querySelectClientes = `SELECT * FROM clientes WHERE id_cliente=$1;`;

            const respostaBD = await database.query(querySelectClientes, [idCliente]);

            if(respostaBD.rowCount != 0) {
                const cliente: Cliente = new Cliente(
                    respostaBD.rows[0].nome,
                    respostaBD.rows[0].nascimento,
                    respostaBD.rows[0].cpf,
                    respostaBD.rows[0].telefone
                );
                cliente.setIdCliente(respostaBD.rows[0].id_cliente);

                return cliente;
            }

            return null;
        }catch (error) {
            console.error(`Erro ao buscar cliente no banco de dados. ${error}`);
            return null;
        }
    }

}

export default Cliente;