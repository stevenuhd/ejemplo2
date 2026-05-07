import chalk from "chalk";
import dayjs from "dayjs";

// Obtener la fecha y hora actual formateada
const now = dayjs().format("DD-MM-YYYY HH:mm:ss");
console.log(now);

//2. mensaje de bienvenida
const welcomeMessage = chalk.green("¡Bienvenido a mi aplicación!");
console.log(welcomeMessage);

//3 mensaje en amarillo con fecha y hora actual
const dateMessage = chalk.yellow(`La fecha y hora actual es: ${now}`);
console.log(dateMessage);