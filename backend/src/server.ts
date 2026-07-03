import app from "./app";
import dotenv from "dotenv";
import {pool} from "./config/db";

dotenv.config();

const PORT = Number(process.env.PORT);

async function startServer(){
    try {
        await pool.query("set schema 'private'");
        await pool.query("select * from utilisateur")
        console.log("Connexion PostgreSQL réussie.");

        app.listen(PORT , () => {
            console.log(`Serveur lancé sur http://localhost:${PORT}`);
        })
    }

    catch(error){
        console.error("Erreur de connection a Postgres");
        console.error(error);
    }
}

startServer();