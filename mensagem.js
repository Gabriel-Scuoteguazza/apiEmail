/*
Pessoa 1 – Desenvolvimento do arquivo mensagem.js com templates de email
👉 Artur
*/

module.exports = {
    assunto: "Obrigado por sua generosidade!",

    texto: `Olá, {{nome}}! 

Sua doação faz toda a diferença 💖. 
Seja muito bem-vindo(a) à nossa comunidade de apoiadores. 
Juntos, vamos transformar vidas!

Atenciosamente,
Equipe do Sistema de Doação Online`,

    html: `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Obrigado por sua generosidade!</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            background: #2E7D32;
            color: white;
            padding: 20px;
            border-radius: 10px 10px 0 0;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            padding: 20px 0;
            font-size: 16px;
            line-height: 1.8;
        }
        .content p {
            margin-bottom: 15px;
        }
        .highlight {
            color: #2E7D32;
            font-weight: bold;
        }
        .btn {
            display: inline-block;
            margin-top: 20px;
            padding: 12px 25px;
            background: #43A047;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            color: #666;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Bem-vindo(a) ao Sistema de Doação Online!</h1>
        </div>
        
        <div class="content">
            <p>Olá, <span class="highlight">{{nome}}</span>!</p>
            
            <p>Seja bem-vindo(a) ao nosso sistema de doação online. Estamos felizes em tê-lo(a) conosco.</p>
            
            <p>Esperamos que tenha uma excelente experiência!</p>
            
            <p>Atenciosamente,<br>
            <strong>Equipe do Sistema de Doação Online</strong></p>
        </div>
        
        <div class="footer">
            <p>Este é um email automático, por favor não responda.</p>
            <p>© 2025 Sistema de Doação Online</p>
        </div>
    </div>
</body>
</html>`
};
