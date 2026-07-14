export function extraerErrores(obj:any): string[]{
    const err = obj.error.errores 

    let mensajeError: string[] = [];

    for(let llave in err){
        let campo = llave;
        const mensajeCampos = err[llave].map((mensaje:string)=>`${campo}: ${mensaje}`)
        mensajeError = mensajeError.concat(mensajeCampos);
    }

    return mensajeError;
}