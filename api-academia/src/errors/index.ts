export class AppError extends Error {
    statusCode: number;
  
    constructor(statusCode: number, message: string) {
      super(message);
  
      this.statusCode = statusCode;
      this.name = "AppError";
    }
  }
  
  export class NotFoundError extends AppError {
    constructor(recurso: string) {
      super(404, recurso + " não encontrado");
    }
  }
  
  export class ValidationError extends AppError {
    erros: string[];
  
    constructor(erros: string[]) {
      super(400, "Dados inválidos");
  
      this.erros = erros;
    }
  }