import type { MedicamentoDTO} from "../interface/MedicamentoDTO.js";
import Medicamento from "../model/Medicamento.js";
import type { Request, Response } from "express";

class MedicamentoController extends Medicamento {


    static async todos(req: Request, res: Response): Promise<Response> {
        try {
           
            const listaMedicamento: Array<Medicamento> | null = await Medicamento.listarMedicamentos();

            return res.status(200).json(listaMedicamento);
        } catch (error) {
            
            console.error(`Erro ao consultar modelo. ${error}`);

           
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de Medicamentos." });
        }
    }


    static async novo(req: Request, res: Response): Promise<Response> {
        try {
           
            const dadosRecebidosMedicamentos = req.body;

          
            const respostaModelo = await Medicamento.cadastrarMedicamento(dadosRecebidosMedicamentos);

            if (respostaModelo) {
                
                return res.status(201).json({ mensagem: "Medicamento cadastrado com sucesso." });
            } else {
                
                return res.status(400).json({ mensagem: "Erro ao cadastrar Medicamento." });
            }
        } catch (error) {
          
            console.error(`Erro no modelo. ${error}`);

  
            return res.status(500).json({ mensagem: "Não foi possível inserir o modelo" });
        }
    }


    static async medicamento(req: Request, res: Response): Promise<Response> {
        try {
          
            const idMedicamento: number = parseInt(req.params.idMedicamento as string);

          
            if (isNaN(idMedicamento) || idMedicamento <= 0) {
                return res.status(400).json({ mensagem: "ID inválido." });
            }

         
            const respostaModelo = await Medicamento.listaMedicamentosPorId(idMedicamento);

           
            if (respostaModelo === null) {
                return res.status(200).json({ mensagem: "Nenhum Medicamento encontrado com o ID fornecido." });
            }

          
            return res.status(200).json(respostaModelo);
        } catch (error) {
            
            console.error(`Erro ao acesso o modelo. ${error}`);

        
            return res.status(500).json({ mensagem: "Não foi possível recuperar o Medicamento." });
        }
    }
}

export default MedicamentoController;