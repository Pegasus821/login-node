import mysql from 'mysql2';

// 1. Aquí estableces la conexión
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'proyecto_db'
});

// 2. Aquí verificas/creas la tabla (Ponlo justo debajo de la conexión)
const sqlCrearTabla = `
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('profesor', 'estudiante') NOT NULL
)`;

connection.query(sqlCrearTabla, (err, result) => {
    if (err) {
        console.error("Error al crear la tabla: ", err);
    } else {
        console.log("Tabla 'usuarios' lista para funcionar.");
    }
});

// 3. Exportas la conexión para usarla en otros archivos
export default connection; 