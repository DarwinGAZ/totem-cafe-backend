import { RequestHandler } from "express-serve-static-core";
import { ZodError } from "zod";
import {
    printerSchema,
    PrinterSchemaType,
} from "../validators/printer.validator";
import {
    CharacterSet,
    PrinterTypes,
    ThermalPrinter,
} from "node-thermal-printer";

export const print: RequestHandler = async (req, res) => {
    try {
        const data = printerSchema.parse(req.body);

        await imprimirCupom(data.cartItems, data.orderCode);

        return res
            .status(200)
            .json({ message: "Cupom enviado para impressão com sucesso!" });
    } catch (error: any) {
        console.error("ERRO REAL DA IMPRESSORA:", error);

        if (error instanceof ZodError) {
            return res.status(400).json({
                error: "Dados do carrinho inválidos",
                details: error.flatten().fieldErrors,
            });
        }

        return res.status(500).json({
            error: error.message || "Erro interno ao imprimir cupom",
        });
    }
};

export async function imprimirCupom(
    cartItems: PrinterSchemaType["cartItems"],
    orderCode: number,
): Promise<void> {
    const totalPrice = cartItems.reduce((total, item) => {
        return total + item.product.unitPrice * item.quantity;
    }, 0);

    const printer = new ThermalPrinter({
        type: PrinterTypes.EPSON,
        characterSet: CharacterSet.PC860_PORTUGUESE,
        width: 28,
        interface: "\\\\127.0.0.1\\BistroPrinter",
    });

    const dataAtual = new Date().toLocaleString("pt-BR", {
        timeZone: "America/Recife",
    });

    printer.alignCenter();
    printer.setTextDoubleHeight();
    printer.setTextDoubleWidth();
    printer.bold(true);
    printer.println("BISTRO 57");

    printer.setTextNormal();
    printer.bold(false);
    printer.println("CNPJ 00.000.000/0001-00");
    printer.println("Rua das Flores, 123 - Centro");
    printer.println("Recife - PE");
    printer.newLine();

    printer.drawLine();
    printer.setTextDoubleHeight();
    printer.setTextDoubleWidth();
    printer.bold(true);

    const displayCode = String(orderCode).padStart(3, "0");
    printer.println(`PEDIDO: ${displayCode}`);

    printer.setTextNormal();
    printer.bold(false);
    printer.drawLine();

    printer.println("CUPOM NAO FISCAL");
    printer.println(`Data: ${dataAtual}`);
    printer.drawLine();
    printer.newLine();

    printer.alignLeft();
    printer.bold(true);
    printer.tableCustom([
        { text: "QTD  DESCRICAO", align: "LEFT", width: 0.65 },
        { text: "VALOR", align: "RIGHT", width: 0.35 },
    ]);
    printer.bold(false);
    printer.drawLine();

    cartItems.forEach((item) => {
        const itemTotal = (item.product.unitPrice * item.quantity).toFixed(2);

        const nomeProduto =
            item.product.name.length > 15
                ? item.product.name.substring(0, 15) + "."
                : item.product.name;

        printer.tableCustom([
            {
                text: `${item.quantity.toString().padStart(2, "0")}x  ${nomeProduto}`,
                align: "LEFT",
                width: 0.65,
            },
            {
                text: itemTotal,
                align: "RIGHT",
                width: 0.35,
            },
        ]);
    });

    printer.drawLine();
    printer.newLine();

    printer.alignRight();
    printer.setTextDoubleHeight();
    printer.bold(true);
    printer.println(`TOTAL: R$ ${totalPrice.toFixed(2)}`);

    printer.setTextNormal();
    printer.bold(false);
    printer.newLine();
    printer.newLine();

    printer.alignCenter();
    printer.println("Obrigado pela preferencia!");
    printer.newLine();

    printer.printQR("https://instagram.com/bistro57", {
        cellSize: 6,
        correction: "M",
        model: 2,
    });

    printer.newLine();
    printer.println("Siga @bistro57 no Instagram");

    printer.cut();
    await printer.execute();
}
