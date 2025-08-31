export const templateForgetPassword: string = `<!DOCTYPE html>
          <html>
          <head>
              <title>Recuperação de senha</title>
          </head>
          <body>
              <h1>Recuperação de senha</h1>
              <p>Click no link abaixo para criar uma nova senha</p>
              <p><a href="localhost:8080/$$token">
                <button>Criar nova senha</button>
              </a>
          </body>
          </html>
        `;