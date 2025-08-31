# 🧩 Frontend Júnior – Desafio TODO (Etapa 1)

Bem-vindo(a)! 🎉  
Este desafio tem como objetivo avaliar seus conhecimentos em **HTML, CSS e JavaScript** (etapa inicial).  
Você irá construir uma pequena aplicação de lista de tarefas (**TODO app**) seguindo algumas regras simples.

---

## 🎯 Objetivo

Construir uma tela de TODO list onde o usuário pode adicionar, marcar como concluído, excluir e filtrar tarefas.  
**Importante:** nesta primeira etapa **não é necessário salvar os dados** (sem `localStorage` ou API). A persistência será uma etapa futura.

---

## 🖼️ Layout esperado

Você terá liberdade criativa, mas siga o wireframe básico abaixo:

```
┌────────────────────────────────────┐
│             TODO LIST              │
│  [ O que precisa ser feito? ][+ ]  │
│                                    │
│  [ Todos ] [ Ativos ] [ Concluídos]│
│                                    │
│  ☐ Estudar grid CSS        (×)     │
│  ☑ Ler sobre eventos JS    (×)     │
│                                    │
│  2 itens pendentes   [ Limpar ]    │
└────────────────────────────────────┘
```

---

## ✅ Requisitos obrigatórios

1. **Adicionar tarefa**: via Enter ou botão “+”.
2. **Excluir tarefa**: botão “×”.
3. **Marcar como concluída**: checkbox.
4. **Filtros**: Todos / Ativos / Concluídos.
5. **Contador**: mostra quantas tarefas estão pendentes.
6. **Limpar concluídos**: remove todas as concluídas.
7. **Responsividade**: deve funcionar bem no celular (>= 320px).
8. **Acessibilidade**:
   - Campos e botões com `aria-label` ou `label` claros.
   - Navegação possível só com teclado (Tab/Shift+Tab).
   - Foco visível em todos os controles.

---

## 🎨 Guia de estilo

- **Fonte**: `system-ui, -apple-system, Segoe UI, Roboto, sans-serif`
- **Cores principais**:
  - Fundo: `#0F172A`
  - Cartão/inputs: `#111827`
  - Texto: `#E5E7EB`
  - Texto concluído: `#9CA3AF`
  - Primário: `#2563EB`
- **Container**: máx. `640px`, centralizado.
- **Bordas**: raio de `10px`.

---

## 📂 Estrutura sugerida

```
/pure
  index.html
  styles.css
  app.js
```

> **Sem bibliotecas externas** nesta etapa. Use HTML, CSS e JavaScript puro.

---

## 🧭 Passos sugeridos

1. Estruture o HTML semântico.
2. Aplique estilos e torne responsivo.
3. Adicione a lógica em JavaScript.
4. Teste os casos de uso manuais:
   - Adicionar, excluir, marcar concluído, limpar concluídos, trocar filtros.

---

## 🚀 Entrega

- Crie um fork ou um repositório público no GitHub com o código.
- Inclua um `README.md` curto explicando:
  - Como rodar (basta abrir `index.html`).
  - Quais partes você fez.
  - O que faria diferente numa próxima etapa.
- Envie o link do repositório.

---

## 🔮 Próximos passos (não agora!)

- Salvar em `localStorage`.
- Versão em React.

---
