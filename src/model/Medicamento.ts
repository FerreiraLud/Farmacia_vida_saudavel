import type { MedicamentoDTO } from "../interface/MedicamentoDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool;

class Medicamento  {

    private idMedicamento: number = 0;
    private nome: string;
    private fabricante: number;
    private principio_ativo: string;
    private data_validade: number;
    private preco: number;

    constructor(
        _nome: string,
        _fabricante: number,
        _principio_ativo: string,
        _data_validade: number,
        _preco: number
    ) {
        this.nome = _nome;
        this.fabricante = _fabricante;
        this.principio_ativo= _principio_ativo;
        this.data_validade = _data_validade;
        this.preco = _preco
    }

    
    public getIdMedicamento(): number {
        return this.idMedicamento;
    }

   
    public setIdMedicamento(idMedicamento: number): void {
        this.idMedicamento = idMedicamento;
    }

    
    public getNome(): string {
        return this.nome;
    }

   
    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getFabricante(): number {
        return this.fabricante;
    }

   
    public setFabricante(fabricante: number): void {
        this.fabricante = fabricante;
    }

   
    public getPrincipio_ativo(): string {
        return this.principio_ativo;
    }

   
    public setPrincipio_ativo(principio_ativo: string): void {
        this.principio_ativo = principio_ativo;
    }

  
    public getData_validade(): number {
        return this.data_validade;
    }

    
    public setData_validade(data_validade: number): void {
        this.data_validade = data_validade;
    }

     public getPreco(): number {
        return this.preco;
    }

    
    public setPreco(preco: number): void {
        this.preco = preco;
    }


    static async listarMedicamentos(): Promise<Array<Medicamento > | null> {
        try {
          
            let listaDeMedicamento: Array<Medicamento > = [];

           
            const querySelectMedicamento = `SELECT * FROM medicamento;`;
            const respostaBD = await database.query(querySelectMedicamento);

            respostaBD.rows.forEach((medicamentoBD) => {
                const novoMedicamento: Medicamento  = new Medicamento (
                    medicamentoBD.nome,
                    medicamentoBD.fabricante,
                    medicamentoBD.principio_ativo,
                    medicamentoBD.data_validade,
                    medicamentoBD.preco
                );

                novoMedicamento.setIdMedicamento(medicamentoBD.id_medicamento);

                listaDeMedicamento.push(novoMedicamento);
            });

            return listaDeMedicamento;
        } catch (error) {
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return null;
        }
    }

    static async cadastrarMedicamento(medicamento: MedicamentoDTO): Promise<boolean> {
        try {
            const queryInsertMedicamento = `INSERT INTO medicamento (nome, fabricante, principio_ativo, data_validade, preco)
                                VALUES
                                ($1, $2, $3, $4, $5)
                                RETURNING id_medicamento;`;

            const respostaBD = await database.query(queryInsertMedicamento, [
                medicamento.nome.toUpperCase(),
                medicamento.fabricante, 
                medicamento.principio_ativo,                
                medicamento.data_validade,
                medicamento.preco           
            ]);

            if (respostaBD.rows.length > 0) {
                console.info(`Medicamento  cadastrado com sucesso. ID: ${respostaBD.rows[0].id_medicamento}`);

                return true;
            }

            return false;
        } catch (error) {
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return false;
        }
    }

    static async listaMedicamentosPorId(idMedicamento: number): Promise<Medicamento  | null> {
        try{
            const querySelectMedicamento = `SELECT * FROM medicamento WHERE id_medicamento=$1;`;

            const respostaBD = await database.query(querySelectMedicamento, [idMedicamento]);

            if(respostaBD.rowCount != 0) {
                const medicamento: Medicamento  = new Medicamento (
                    respostaBD.rows[0].nome,
                    respostaBD.rows[0].fabricante,
                    respostaBD.rows[0].principio_ativo,
                    respostaBD.rows[0].data_validade,
                    respostaBD.rows[0].preco
                );
                medicamento.setIdMedicamento(respostaBD.rows[0].id_medicamento);

                return medicamento;
            }

            return null;
        }catch (error) {
            console.error(`Erro ao buscar medicamento no banco de dados. ${error}`);
            return null;
        }
    }

}

export default Medicamento ;