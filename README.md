# PREMIUM INVITES STUDIO — MODELOS MESTRES v1.0

**Comece por `documentacao/GUIA-PASSO-A-PASSO.md`.**

Este projeto é o **MODELO**, não um convite de cliente. As artes incluídas são placeholders e devem ser substituídas.

## Regra principal

**Novo cliente = duplicar este projeto + trocar artes + preencher `config.js` + publicar.**

Não há nome de repositório fixo em nenhum `index.html` e todos os caminhos para artes/álbum são relativos. Você não precisa editar o HTML para trocar informações ou ativar/desativar funcionalidades previstas.

| Local | Editar para cada cliente? | Conteúdo |
|---|---|---|
| `index.html` | **NÃO** | Motor fixo do convite interativo |
| `config.js` | **SIM** | Nome, contatos, links, botões, vídeo, música, tema e posições |
| `assets/*` | **SIM** | Artes do convite, preview WhatsApp e mídias opcionais |
| `album/index.html` | **NÃO** | Motor fixo do álbum V6 |
| `album/config.js` | **SIM, se houver álbum** | Evento, tema, Supabase e moldura |
| `album/assets/moldura.png` | **SIM, se houver álbum** | Moldura transparente 1080 × 1920 |
| `supabase/CRIAR-ALBUM-TESTE.sql` | **SIM, para testes** | Alterar só `v_evento` e executar no SQL Editor |

## Recursos do convite

- Carta inicial clicável; vídeo opcional em `assets/video.mp4` e música opcional em `assets/musica.mp3`.
- 3, 4 ou 5 botões principais ativáveis (RSVP, localização, manual, dress code, presentes); botão de álbum opcional.
- **Botão de informação (i) sempre presente**, que abre o pop-up `assets/info.webp`.
- Botões Liquid Glass opcionais; também aceita hotspots transparentes sobre botões que já estejam desenhados nas artes.
- Páginas de manual, dress code e presentes; ação Voltar; cópia da chave Pix; contagem regressiva opcional.
- Editor visual `?editor=1` para mover e redimensionar áreas clicáveis. **As mudanças só ficam permanentes quando copiadas para `config.js`**.
- Sem nomes de clientes nem de repositórios gravados no HTML.

## Recursos do álbum

- Foto com moldura 9:16, miniatura e original privada, enviadas ao mesmo projeto Supabase da Premium Invites.
- Galeria, contador, faixa animada 9:16, ampliação de imagem e envio por celular.
- Paleta, textos, evento e moldura controlados pelo `album/config.js`.
- Álbuns separados por `eventoId` e pastas, com políticas de teste específicas.

## ATENÇÃO — Segurança

Este pacote **NÃO é uma versão comercial segura** do álbum: os uploads utilizam permissões anônimas e `fotos-eventos` é um bucket público. O script SQL foi desenhado **para testes com imagens fictícias**; não envie QR Codes a convidados reais antes de implementar controles de acesso, proteção contra abuso e moderação. Veja `documentacao/SEGURANCA.md`.

## Como publicar

Faça upload dos arquivos **dentro do repositório do cliente** no GitHub. Em Settings → Pages, configure main / (root). O álbum, se ativado, ficará no endereço `https://premium-invites.github.io/NOME-DO-REPOSITORIO/album/` automaticamente, sem alterar `index.html`.

O arquivo `assets/preview-whatsapp.jpeg` tem 1200 × 630 para compartilhar como imagem. **A prévia automática de links no WhatsApp depende de metadados Open Graph estáticos acessíveis aos bots**, e não é garantida por um `config.js` carregado com JavaScript em GitHub Pages; veja o guia.
