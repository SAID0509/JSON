
const CryptoJS = require('crypto-js'); 
const fs = require('fs');             

const archivoEntrada = 'encriptado.json';
const archivoSalida = 'output.json';

try {
  console.log(`Leyendo: ${archivoEntrada}...`);
  const dataEncriptada = JSON.parse(fs.readFileSync(archivoEntrada, 'utf-8'));

  console.log('Desencriptación...');
  const dataDesencriptada = dataEncriptada.map(item => {

    const bytes = CryptoJS.AES.decrypt(item.en_message, item.key);
    
    const mensajeOriginal = bytes.toString(CryptoJS.enc.Utf8);
    
    return {
      mensaje_desencriptado: mensajeOriginal
    };
  });

  fs.writeFileSync(archivoSalida, JSON.stringify(dataDesencriptada, null, 2));
  
  console.log(`Mensaje desencriptado`);
  console.log(`Los datos desencriptados se han guardado en: ${archivoSalida}`);

} catch (error) {
  console.error('❌ ¡Ha ocurrido un error!', error.message);
}