![Foco](/img/logoFoco.png)

# Foco

Organizador de estudos com barra de progresso em HTML, CSS e JavaScript puro, integrado ao mockapi.io.

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/css-%23663399.svg?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

---

## Modelo de dados

Recurso no mockapi.io: `estudos`

| Campo             | Tipo             | Opções                                                                     |
| ----------------- | ---------------- | -------------------------------------------------------------------------- |
| `assunto`         | `texto`          | —                                                                          |
| `materia`         | `texto (select)` | `Programação`, `Banco de dados`, `Redes`, `Matemática`, `Inglês`, `Outras` |
| `horasPlanejadas` | `número`         | —                                                                          |
| `horasEstudadas`  | `número`         | —                                                                          |
| `prazo`           | `texto`          | —                                                                          |
| `status`          | `texto (select)` | `A estudar`, `Estudando`, `Revisando`, `Concluído`                         |

### Exemplo de retorno (`GET /estudos`)

```json
{
  "id": "1",
  "assunto": "Box Model e Estilos de Linhas",
  "materia": "Programação",
  "horasPlanejadas": 12,
  "horasEstudadas": 6,
  "prazo": "2026-12-10",
  "status": "Estudando"
}
```

## Links

- **API (mockapi.io):** https://6b07740858419b87a4384018.mockapi.io/estudos
- **Repositório:** https://github.com/wesleywsilva11-dev/FOCO-Projeto-Individual.git

## Como abrir

1. Clone o repositório:

   ```bash
   git clone https://github.com/wesleywsilva11-dev/FOCO-Projeto-Individual.git
   ```

2. Abra o arquivo `index.html` no navegador.
