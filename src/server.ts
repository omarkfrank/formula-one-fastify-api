import { app } from './app.js';

const startServer = async (): Promise<void> => {
  try {
    // Entrada padrão da aplicação.
    // Este arquivo sobe a API sem dados iniciais.
    await app.listen({
      port: 3333,
      host: '0.0.0.0',
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

startServer();
