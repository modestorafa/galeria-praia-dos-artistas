/* ===================== DADOS (troque aqui) =====================
   Acervo real fotografado (dez/2026): 54 obras do álbum do acervo.
   Títulos de trabalho descritivos; artista, ano, técnica e valores em calibração.
   As fotos apontam para o álbum compartilhado do acervo (Google Fotos). */
const ARTWORKS = [
  {title:'Marinha com barcos', artist:'Acervo da família', price:null, seed:100, p:['#0a3d4d','#2a9d8f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOGeHDUHZablLEwXOD-HhJNdO3jvBdsNlnGGQbCizMV3meZdtlRwcphIsgmHEqNqCfBV4MhjaYJcN_yjuXxowuCYcRHNnN9pcNOvC_7xB5FPDx0UiLj=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Baianas à beira-mar', artist:'Acervo da família', price:null, seed:101, p:['#0a3d4d','#2a9d8f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPcAbrn4ZxDWSJueAQ5bJ5wdfUzVOIrBnfVF8dzzaL5WI8kXGPl8E--W_zuMc4MCO7XEuKhnFCXrCYyZYuBDeTkx1qCJQiQgadKD88-uNX825FdPDAU=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Baianas à noite', artist:'Acervo da família', price:null, seed:102, p:['#10131a','#8d99ae','#efc35b'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNGwnEpCV86r9-r9vLey3D-2YQvf3xIOO5odcpeSNP-BqOn1KFFiCREIdQCV62WNgv9hWWdY5zHKxgWp6S7frFeO_w0zSAGZW_lW_DKXGfFfjKLef7L=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Baianas com flores à noite', artist:'Acervo da família', price:null, seed:103, p:['#10131a','#8d99ae','#efc35b'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPu1lP5xxT8H4Q8zOs1wwhzAauBP461Q7Xe1vN-TegCernSNWxp1Cbq76BZztlyBpto4y4-pE2RGBJB-3UbNf-Q6vyjFblzx7erJAloas7HoDCEnUJh=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Retrato com turbante', artist:'Acervo da família', price:null, seed:104, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNKrMqUKhyJCf2oZ1eYDum7x1vQRo_X3nX3BBW8KnUHKxOeVP1qtu0SvqBD2EKCgzzHg-O0CI6UqIBY0uIRc4IIjo6nbs0C3dePnCoz0L_eAsmZqB4v=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Retrato de homem com turbante', artist:'Acervo da família', price:null, seed:105, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMkhzP1nDA3n6DccGYjMqI1S3uOVkQ-KFC7dt2tAZyOjq6ey_4_J0mkoLUJmYsGxmDaQaQGgrpE8PV_JbIzjQsjEDUSSTl9vUeziwVzeLr3Z8PGwqxb=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Retrato de perfil', artist:'Acervo da família', price:null, seed:106, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczN_rgQO1lVdoPUirQ5llKR3jIu3NgSP_tFR5U9s_opujz-HuBueSa6TakgLw3cCVkOuZVd5_j8MrHUaXQiFALyk28n3hT8SgbbAklgov5kvsKi5NjQ6=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Estudo de nu', artist:'Acervo da família', price:null, seed:107, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMYUpD1ajcr8J0tti5qU-IEGknErBsxRhchmuLAaCHyJKZ33Cl9YE_dpKuESfB7gh5BrF2-xQMdWe0E4pwI1WpApJZ9lOYuFu9nrwdQSLDSe940if6d=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Gato amarelo', artist:'Acervo da família', price:null, seed:108, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPi9FypERlMeZmBT0_0TO-CGKX_JLi-blG0teW8q8OH0aM9RCbpP1reYr7XTvckg2ER-kXPkRcLTS2J_SMY0CyskZCZLf8zSISY6sAForYNbI_2EByG=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Dançarinas em sombra', artist:'Acervo da família', price:null, seed:109, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPiWmQh6wJZ-pQVEqKdGyrbg7TIKFz0Sm9_eENPnjXBGEBiN7fIyD64RZOyJGHylEy0885_AlH4incjIItGjPUsiac-g1Aw-tkq3caraVbjO0M0PJeN=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Arlequim em mosaico', artist:'Acervo da família', price:null, seed:110, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP61Fz_ZZ0C-Cgb8bNfErFYg4G9OFmgl4dNIzO88ozJbbu76p_GSIWFyOHAMQOdio8x1p0YPwOAndGelNLPEkL_K8Em-S4yz9Qm6Keo5Rn3GYQZVdMh=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Arlequim no arco', artist:'Acervo da família', price:null, seed:111, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMFpZ9vI62g4q3rZmV4rw15Vv-nsjV98QYD3GLqAUaaDKj1OjptcwfbMw_vcZYuulEGj-eXZsAyl5VhL3xXcaAO19ICTvJp3-IJAJ2DUXUDs2n5lczJ=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Arlequim com buquê', artist:'Acervo da família', price:null, seed:112, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNba2y-Sv-SlupSt5ZEzf51QKXVEqCdvPD5qWOScDrSE3KAiN3WqqIfhiTA95XWz-1fx25DLZzTMuBxMPnby7vPWYndF0uLQLDZiK1RqaGhCXwm1kHN=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Arlequim com flores', artist:'Acervo da família', price:null, seed:113, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOE4cEqDv0OfO5SLEiyaqrULuYL-UrFsauJCUnF9ji0MS-7xhvxG2SOz0ZIbmAZTEYVWErDy8gSZP9VrdaCPPKSP2AVBIjEeedbBCaClz99-4tFaR5U=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Arlequim com balão', artist:'Acervo da família', price:null, seed:114, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczN3KbqAv47BMoOHRLYK2djKaHtLFTGdxGPBFZaojpIIOvqGpb2D-XTCVKRz1B4-m9PjeFyK9YXeKggi4KAKFWfVtRvG_gqcajP8DIKd_hc9d0iwFCPg=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Mulher com peixes', artist:'Acervo da família', price:null, seed:115, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczM_mTFgZnLJ93Ai9KEHomtaVgXSenfRDtCyux7zHUNemU_vxqac-5CQe7gl0LmQHf82_O0gJoEIQle9iOHNO3UMU8nogBzH2ajUNWBlketECz3s_-aJ=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Dama coroada com pássaros', artist:'Acervo da família', price:null, seed:116, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMsH1XfrheF2rdisCVH-2H6QoMMbFFA7o_4ANtoiBAqDXYP5Rtqwuu0ozWihmFeG2tOMr93WAXMHuHm7EqMQXAlPU8zs-1wETNdRrOb5SmGlxKi-waz=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Casal com pássaros', artist:'Acervo da família', price:null, seed:117, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPkeoXoZxLHnhPb4NnC1lKo3zM-T9pSQyJiLqxGX9FW2w_DYWJ8ojZSBr3xcsbwMSi2BwrgsHx56dtxuIAq9ri0X0P6PQyxA2hxc2f3kvXRc6EyU0TZ=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Personagem de festa', artist:'Acervo da família', price:null, seed:118, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNn6z7h9RJGJB2-p4L2bxnH6qezTGdh6kzXV6S7x_260yHKsRZDGMPMKPHBa-vBG5bKjE9oiF1VYh4OBgU6VZn7RFWMMt1BgKJnYcZJQnIno38VeS1p=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Santo em moldura florida', artist:'Acervo da família', price:null, seed:119, p:['#1d3a24','#c9a227','#e76f51'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPD71blrAf_OpmmwYUwkG3y2qb-zClykTNhD2RTGPHHZLbq0__oMDrW24jG2a8ctC5MRHFoaQIHo2EoGUVO88H1wZl9sJUHM1A_BdYcj3itIMoU4uWF=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Figura com feixes', artist:'Acervo da família', price:null, seed:120, p:['#1d3a24','#c9a227','#e76f51'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPvCiKzY4UXjHrixHaWjVQ6vRtq1_C9tuphixlLQLrRJT0dCrWo4AEOkucZFQnwIESMDbq8e6ZEnehQJbJAuMEuPWFSH2Ss3_ReEdg7nriIQN-w6Cfe=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Procissão em painel alto', artist:'Acervo da família', price:null, seed:121, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPofKzK5MN-PH9F6qOioM125vDdbpm_8pVVaRga7yHCoqampxPS_B3BaaYRR9eoMT5EmdP4lE3GhRNQFi87ALZrkFOT7Z4gZydReBTHyBl5RfIsM1ZB=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Friso carnavalesco', artist:'Acervo da família', price:null, seed:122, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOFWh7M0nx9gXiZiLLZ7yOmQs0EVTOJB3gKWk9MsM6B_l1-JwK2sjbCpL93FD9d4-YKqV5WhL5LV0qppZvl2IWHfBScbCQQDO-ZR-P6VHRIUuR5QJG9=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Casal fantasiado', artist:'Acervo da família', price:null, seed:123, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOh9OfvGtxAEChU3iuqfCh7QAh1MCYKrUEKqc1ZfmEsIAs06DnwfLkm16VlIdp3pEeBJWyTGuJcl91eaKLY0j0MpkhHE3EuS5vgxaeg1b_U5qyTDpa3=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Rua com igreja', artist:'Acervo da família', price:null, seed:124, p:['#26333d','#3a7ca5','#dbe9ee'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP7BhUylPB_t78HsKh1ZNvR-eM7OGN5_75ZH38uEfnls69bmOafkVxCKGhQogIDiwkPeTtl1VLiUNHUB5H_AJB7iocON3qiWcUjnt5-rfDFEjSPyk2z=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Casario colonial com figuras', artist:'Acervo da família', price:null, seed:125, p:['#26333d','#3a7ca5','#dbe9ee'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMcw8fj5DyqPf3pi5NqY661ypbgeLKX6GWFWI5GIAFdAofCja43W-xiJ7D0JkWjpfxu0qRRui-Lpj2R9yJ6F-zDyrg0lVakzPOY5tQqCfHcYN_W7uA6=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Igreja colonial', artist:'Acervo da família', price:null, seed:126, p:['#26333d','#3a7ca5','#dbe9ee'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOhzb2qpGDwwrF8h50oibHg_rcnN3ibeYxnC5MIDwUNANapJVP5xdRqbDFBVX6Vu08G1EhN-mkYlwUA06HpNz0zjF14EEvQtizQ6NsRHCjFkCuDH4rc=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Pelourinho em azul', artist:'Acervo da família', price:null, seed:127, p:['#26333d','#3a7ca5','#dbe9ee'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPmm-HnHLLaAP_8y_VLURRAUhKVTqhRfGoM5vyxcrsLn0zzlliYY47Q3DdHIO3TuCbbUCtYrbr7V84v5NjpXkyHdANcybIboIApaM9ckVWmrOKZUBOS=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Paisagem colonial', artist:'Acervo da família', price:null, seed:128, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOpiMOAtlHS8NGWlZ4NLCtUio_e_cg85ciW-A9Pvwff1RH7Z0lFwJrGRXQWuZum3nYz9Rktb-cjUH7nBB_oJoIkHzV89yEbhnpM6UnUghtnHzN1jn3e=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Paisagem com canteiro', artist:'Acervo da família', price:null, seed:129, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPXiZlZmwI1nxWIJN266xwWJXKoojcPssC2eNO0iTUzgJ9PZDWzClzMhzclXwB7N5lKZBEC7OuYEAHDbNMOnrS94mnwUaP8uYKCnY2NoMw84hXFQG_z=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Paisagem verde e terracota', artist:'Acervo da família', price:null, seed:130, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNGe7MKjprJ-iy-JoxWAsz1KVAjQtjLJAj3-bhQm2nc1WoFxRNNiY7XW_6IZ-mwWRWSLimvn3XYdW3n1SDCYEPc0XBROvygTyuTMsQJ_oSt2reod_q1=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Paisagem com banco', artist:'Acervo da família', price:null, seed:131, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOi_Z0qE_ijT5iMXbXdnidvu16oIm49SV-sF19UZnQRGhD8dnlqQhuyRjgNs1DYOmzFBoKi1Hp55YWSt_OADeIDNiHFDmPhFHCzQvG8E3jd2pjsFa4f=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Terraço com árvores', artist:'Acervo da família', price:null, seed:132, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP7oBlRec7b_h-LhpmKXciLgr6Gv7d849TYRufogHAhmOM2vvrrbAn5jIFp0kOvo8EyMNufxkeNw-uQqggFheVV0zAFeGZ1l8kXh7am_ia8tIcL30Pu=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Casa verde', artist:'Acervo da família', price:null, seed:133, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczO2W-SbxSlkq3Jepp5B8e7Y8MUJeqL0W6u4oQ7rdzvlrAcpXMWlR5drEkoZxXqxxapf0nSz_yN1ermQ_hPipt3K1-QbsgTfvLwco8gaTok0ULenA_pU=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Natureza-morta com flores', artist:'Acervo da família', price:null, seed:134, p:['#241a14','#8d5b34','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPH4UqwTTXW1LlMMpxj-kdTVzXr-Nl4CoT2Zojtso_lPxGek76YbeiNMkvNOpcRyZwu4eqIfMjlrlCY08Gr4c9YZDSih3wFIarirBReTQjC8mdVf8fX=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Vaso azul com flores', artist:'Acervo da família', price:null, seed:135, p:['#241a14','#8d5b34','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMIO8oN2EeHngrgJ3EX6ivP7Et0Y47NofX23v3mQEAKzImSMPdQvzwBT5OGsslO1txs1xSzAA6n5zI8laS-PaSMICw2egLhFidnkm67Z7YxILsmWruO=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Lagoa dos peixes', artist:'Acervo da família', price:null, seed:136, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczMpqNCnd6rpLMfEz7VrJgi-UDLW9wRdKtSZV-6QairhMkrLUzhAW8RmapCj4lEmwWXlDRKZENL2O2EL4yL8JtlA4upKJ8qS8bdoQ41xOV4AaJw3LFIg=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Cena com jumento', artist:'Acervo da família', price:null, seed:137, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNg0SWPECZ4UbPPp3srMBnYh-0mZAlbHl36gIdUPzdwfn2Dbou1tayZ3Ms8J5NsMsTPPO51MFpqY32ToQjby5eEwu4Q9iQhTtCLdm3u1HSdRFefxIxi=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Peixes em azul', artist:'Acervo da família', price:null, seed:138, p:['#0a3d4d','#2a9d8f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNrbtBnkBjJzlQi7OCxcBnwwE7ZvNuYxUPXrOE7XAM2Zxu1gJOgpZhf2L4k-xuPuzN_SIEvIu1PfffS73ZuK54-Il2bB1MmWLCfNx1KPePIaTJ2D3bF=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Pássaro vermelho', artist:'Acervo da família', price:null, seed:139, p:['#3a2415','#e76f51','#e9c46a'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP3pzOlmn8TzhlVJjiAEiPzJdS6n5VZq-0VZ9C9dSQzAD7HhidrU3AMV9HxM66xfNQn14D9MHchZF2vNMtpkm622mZoQe4FnZleGsC0ZSV0sTL_0NIQ=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Cavaleiro em campo vermelho', artist:'Acervo da família', price:null, seed:140, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNZ9CVHhAiYXTDxt752MFReOWTyVv-DtGyaFqwgIrfZ8jb62dI2EIYvLuEafGvjApxi8PoyWTCaRvvhOP90HNpCT0lYwKlUNecseZbVHb_CMFn-zbFY=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Figura na ponte', artist:'Acervo da família', price:null, seed:141, p:['#2a2416','#7a8c4f','#dcc793'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNbNk_4t-1iJ7Fia3eAcMVb8u0mbux0g09Mg14j1-1cCL1jZa6x7clHrFEn6BkCgVosP_4Kv6-PPTltPumIAlA_8570aHWdntg2ppEwVKjyR8H9wRoU=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Diamante geométrico', artist:'Acervo da família', price:null, seed:142, p:['#1a1a2e','#c1121f','#f4a261'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczO5Xx0AOfKgix8g-CPyX1Z__3HE7jXseh5PjzntzJDJeErHES9IU9C_e5CmxIYpzUQSGm-YK1ofC-RF30f2K-uUOXKEALxCoRKshNh0aj9D80CeJBju=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Corações geométricos', artist:'Acervo da família', price:null, seed:143, p:['#1a1a2e','#c1121f','#f4a261'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczOJlQKREMRrtpcd-8cZgd_YelfZnTS_bLMtNG9j4JvX1tpIRwFudYrA7G1QAqgxeHT1ykDba37Wc_8cjAC08IZHV6PyNzB9Irq5pkg_olgPebcE6k7m=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Borboletas', artist:'Acervo da família', price:null, seed:144, p:['#1a1a2e','#c1121f','#f4a261'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPO-QSwf6eJ500S8Lkh0HMZVJ1iVZRWZxBQ1hOrd7OE11Cd3XLrpS791tXaqebOuaDK1CnNv7ouNW6tA5-X1ZBaWUyhVzjjtlBT8fdxtCinCn0ApFlG=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Máscara em bronze', artist:'Acervo da família', price:null, seed:145, p:['#15181d','#b08d57','#8d99ae'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP3JutRysXqksGLNZyhP8XYDk8UQPJy75U1TYInsyvRMAupOAKeBDuVWcCRiSh2b-ntRNkzRVvTvWIuhRb6U7_Texz6BACU4h1rBjrBmhiStAcdVYpn=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Painel de pássaros talhado', artist:'Acervo da família', price:null, seed:146, p:['#15181d','#b08d57','#8d99ae'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPXl7p-3FCr0eARob3fKmx0c-Y_BGs4xs7rnut0ykYPjH2f8nXM3gRcbNKEezJgJlNwtsmtCbjKA4KKzl6rCwqwRCYSGJq06MTMKA9oW475061iJ8p3=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Painel de dançarinos', artist:'Acervo da família', price:null, seed:147, p:['#15181d','#b08d57','#8d99ae'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPnAzO2rQ-iPmw53ZWLWHm-N6YPkKaWWtszb6jh5eYARzlOiZCjhFEJ_A7Jt_-WVcJG54FzM7VPlgWJF5k7X5Cle1V9vZOKls86-i8saZ6Q72dKaOqz=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Escultura de bronze', artist:'Acervo da família', price:null, seed:148, p:['#15181d','#b08d57','#8d99ae'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNvqIkR_yC0eHtRSK9l2X15Sw6xbk3Npj5Iw0Wbpel4oHTmibCe3_nFwuhO-a4yHgjPnDUIpijVAqHeab7cYgpCTpBTH3TwzZmf2aLm5Ac0hfZiQIvr=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Escultura dourada', artist:'Acervo da família', price:null, seed:149, p:['#15181d','#b08d57','#8d99ae'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczPcfN0Noyy4d_ffm8M0FANOY5OfXv6DtWzAu7ftK_PVhWuVmPBc4MXBXgiRYxznJc3z4HdquyKJnrZMpE2IPh7_C7Sq-SWjEZKUufarj30zSgxj9P13=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Figura sentada', artist:'Acervo da família', price:null, seed:150, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNsu2LX9REj1KdSSfQOV9M4reJOCuMLMzUD-Vmi1zDMnCegCgK0DWXU3iT6hLn6hVozp5nT6_GDprNLMq3ozZQHaiOXolaodQwshB-bM0nO-V7kXgej=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Mãe e criança em azul', artist:'Acervo da família', price:null, seed:151, p:['#241436','#7b5ea7','#e0aaff'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczNoKF-o6HyNMxoVZEKlIztoQEn29q8Cj6oWZogR_BAY2kTMISeIZxFtV_7IENnWkAyyKeYEZe8Av9jslBPEhh9_JVRlHJWLqhczAAu3ijUDig_qHiAO=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Menina com vaso', artist:'Acervo da família', price:null, seed:152, p:['#2a1a12','#c9a227','#8d5b34'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczP6ZPGTJySKcW3qf99mVJYaD2VudXaLw2kueIzX0GcW71aG4jRvheQfVjReuZCJS4ai9tLC4ul5h5CT97XhSE8Z1MRozaZBmm2eCc2R_YGfzaagCEfK=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'},
  {title:'Cabeça cubista', artist:'Acervo da família', price:null, seed:153, p:['#1a1a2e','#c1121f','#f4a261'], motif:'strips', coll:'Acervo',
   img:'https://lh3.googleusercontent.com/pw/AP1GczM3ABL2_1Ihi6nEWWI7aLxoJq9hKEbHzvm51MW3FijglrQw-fgmKw60Ru1kZ1om6sxMxUnDpvJPwEZhMpwwW6Vsu-ULUz6V8qY5v4liMiTTljyi5VF-=w1200',
   prov:'Acervo da Galeria Praia dos Artistas · metadados e valores em calibração'}
];

function svgFor(a){
  const r=mulberry32(a.seed),rnd=(mn,mx)=>mn+r()*(mx-mn);
  const[c0,c1,c2]=a.p;let s='';
  if(a.motif==='waves'){for(let i=0;i<6;i++){const y=rnd(110,560);
    s+=`<path d="M0 ${y} Q 200 ${y-rnd(25,130)} 400 ${y} T 800 ${y}" fill="none" stroke="${i%2?c2:c1}" stroke-width="${rnd(6,26)}" opacity="${rnd(.4,.95).toFixed(2)}"/>`;}}
  else if(a.motif==='orbs'){for(let i=0;i<14;i++){
    s+=`<circle cx="${rnd(40,760)}" cy="${rnd(60,540)}" r="${rnd(14,95)}" fill="${[c1,c2,'#f5f0e6'][i%3]}" opacity="${rnd(.25,.85).toFixed(2)}"/>`;}}
  else if(a.motif==='strips'){for(let i=0;i<9;i++){const x=rnd(0,760);
    s+=`<rect x="${x}" y="0" width="${rnd(18,70)}" height="600" fill="${i%2?c2:c1}" opacity="${rnd(.3,.9).toFixed(2)}" transform="rotate(${rnd(-6,6).toFixed(1)} ${x} 300)"/>`;}}
  else if(a.motif==='dunes'){for(let k=0;k<4;k++){
    s+=`<path d="M0 ${520-k*95} Q 200 ${390-k*95+rnd(-45,45)} 420 ${480-k*95} T 800 ${440-k*95} L800 600 L0 600 Z" fill="${k%2?c1:c2}" opacity="${(.5+k*.13).toFixed(2)}"/>`;}}
  else if(a.motif==='shards'){for(let i=0;i<10;i++){
    s+=`<polygon points="${rnd(0,800)},${rnd(0,600)} ${rnd(0,800)},${rnd(0,600)} ${rnd(0,800)},${rnd(0,600)}" fill="${i%2?c1:c2}" opacity="${rnd(.3,.9).toFixed(2)}"/>`;}}
  else if(a.motif==='ring'){const cx=rnd(320,480),cy=rnd(220,380);
    for(let k=5;k>0;k--){s+=`<circle cx="${cx}" cy="${cy}" r="${k*52+rnd(-8,8)}" fill="${k%2?c1:c2}" opacity="${(.28+k*.12).toFixed(2)}"/>`;}
    s+=`<circle cx="${cx}" cy="${cy}" r="46" fill="#f5f0e6" opacity=".9"/>`;}
  
  else if(a.motif==='beach'){      /* vista aérea estilizada da Praia dos Artistas, Boca do Rio */
    s+=`<rect x="-60" y="-60" width="920" height="720" fill="#dcc793"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,130 Q 640 250 440 320 Q 250 385 70 455 L-60,505 Z" fill="#0a3d4d"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,235 Q 640 350 440 405 Q 250 460 70 525 L-60,575 Z" fill="#147c8c" opacity=".92"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,330 Q 640 435 440 480 Q 250 525 70 590 L-60,640 Z" fill="#3fb0b4" opacity=".85"/>`;
    for(let k=0;k<5;k++){const rx=rnd(140,620),ry=rnd(360,470);
      s+=`<ellipse cx="${rx.toFixed(0)}" cy="${ry.toFixed(0)}" rx="${rnd(22,64).toFixed(0)}" ry="${rnd(8,20).toFixed(0)}" fill="#0a3d4d" opacity="${rnd(.35,.6).toFixed(2)}" transform="rotate(-18 ${rx.toFixed(0)} ${ry.toFixed(0)})"/>`;}
    s+=`<path d="M-60,600 Q 130 648 320 612 Q 520 576 700 610 Q 790 626 860 606" fill="none" stroke="#f2fbfb" stroke-width="9" opacity=".92" stroke-linecap="round"/>`;
    s+=`<path d="M-60,616 Q 150 660 340 626 Q 540 592 720 624" fill="none" stroke="#f2fbfb" stroke-width="4" opacity=".6" stroke-linecap="round"/>`;
    s+=`<path d="M-60,640 Q 160 684 350 650 Q 550 616 730 648" fill="none" stroke="#c9ad76" stroke-width="16" opacity=".8" stroke-linecap="round"/>`;
    const ub=['#c1121f','#2a9d8f','#e9c46a','#7b5ea7','#c1121f'];
    for(let k=0;k<5;k++){const ux=rnd(120,700),uy=rnd(510,580);
      s+=`<ellipse cx="${(ux+4).toFixed(0)}" cy="${(uy+6).toFixed(0)}" rx="16" ry="6" fill="#3a2415" opacity=".35"/>`;
      s+=`<circle cx="${ux.toFixed(0)}" cy="${uy.toFixed(0)}" r="15" fill="${ub[k]}" opacity=".92"/><circle cx="${ux.toFixed(0)}" cy="${uy.toFixed(0)}" r="2.5" fill="#3a2415"/>`;}
    for(let k=0;k<12;k++){const px=rnd(90,720),py=rnd(500,590);
      s+=`<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${rnd(2.5,4.5).toFixed(1)}" fill="${k%2?'#3a2415':'#1d1a2f'}" opacity=".85"/>`;}
  }

  else if(a.motif==='beachpav'){   /* praia + pavilhão de vidro central */
    s+=`<rect x="-60" y="-60" width="920" height="720" fill="#dcc793"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,130 Q 640 250 440 320 Q 250 385 70 455 L-60,505 Z" fill="#0a3d4d"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,235 Q 640 350 440 405 Q 250 460 70 525 L-60,575 Z" fill="#147c8c" opacity=".92"/>`;
    s+=`<path d="M-60,-60 L860,-60 L860,330 Q 640 435 440 480 Q 250 525 70 590 L-60,640 Z" fill="#3fb0b4" opacity=".85"/>`;
    for(let k=0;k<5;k++){const rx=rnd(120,680),ry=rnd(360,470);
      s+=`<ellipse cx="${rx.toFixed(0)}" cy="${ry.toFixed(0)}" rx="${rnd(22,64).toFixed(0)}" ry="${rnd(8,20).toFixed(0)}" fill="#0a3d4d" opacity="${rnd(.35,.6).toFixed(2)}" transform="rotate(-18 ${rx.toFixed(0)} ${ry.toFixed(0)})"/>`;}
    s+=`<path d="M-60,600 Q 130 648 320 612 Q 520 576 700 610 Q 790 626 860 606" fill="none" stroke="#f2fbfb" stroke-width="9" opacity=".92" stroke-linecap="round"/>`;
    /* pavilhão de vidro: caixa ampla no centro, porta de vidro ao centro */
    s+=`<rect x="150" y="150" width="500" height="330" fill="#bfe3e8" opacity=".30"/>`;
    s+=`<rect x="150" y="150" width="500" height="330" fill="none" stroke="#e8f4f6" stroke-width="10" opacity=".85"/>`;
    s+=`<rect x="150" y="128" width="500" height="26" fill="#e8f4f6" opacity=".75"/>`;
    for(let k=1;k<8;k++){const x=150+k*(500/8);
      s+=`<line x1="${x}" y1="154" x2="${x}" y2="480" stroke="#e8f4f6" stroke-width="5" opacity=".55"/>`;}
    for(let k=1;k<4;k++){const y=150+k*82.5;
      s+=`<line x1="150" y1="${y}" x2="650" y2="${y}" stroke="#e8f4f6" stroke-width="3" opacity=".35"/>`;}
    s+=`<polygon points="150,480 650,480 690,540 110,540" fill="#3a2415" opacity=".22"/>`;

  }
return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Imagem ilustrativa da obra">
    <defs>
      <linearGradient id="g${a.seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/>
      </linearGradient>
      <radialGradient id="v${a.seed}" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g${a.seed})"/>${s}
    <rect width="800" height="600" fill="url(#v${a.seed})"/>
  </svg>`;
}
function fill(el,a){ el.innerHTML=a.img?`<img src="${a.img}" alt="${a.title} — ${a.artist}">`:svgFor(a); }
function fmt(n){return n==null?'':'R$ '+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
  t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
