<template>
  <v-app>
    <v-main>
      <v-container>
        <h1 class="mb-6">Ficha de Monitoria</h1>

        <!-- Botão para criar nova sessão -->
        <v-row class="mb-6">
          <v-col cols="auto">
            <v-btn color="primary" dark icon @click="addSession">
              <v-icon>mdi-plus</v-icon>
            </v-btn>
          </v-col>
        </v-row>

        <!-- Sessões dinâmicas -->
        <v-row v-for="(session, sIndex) in sessions" :key="sIndex" class="mb-6">
          <v-col>
            <v-card outlined class="pa-4">
              <!-- Cabeçalho da sessão -->
              <v-row align="center" class="mb-4">
                <v-col cols="10">
                  <v-text-field v-model="session.name" label="Nome da Sessão" placeholder="Digite o nome da sessão"
                    dense clearable outlined></v-text-field>
                </v-col>
                <v-col cols="2" class="text-right">
                  <v-btn color="red" @click="removeSession(sIndex)" icon>
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </v-col>
              </v-row>

              <!-- Input de novo item -->
              <v-row class="mb-4">
                <v-col cols="6">
                  <v-text-field v-model="session.newItem" label="Adicionar Novo Item"
                    placeholder="Digite um item e pressione Enter" @keyup.enter="addItem(sIndex)" dense clearable
                    outlined></v-text-field>
                </v-col>
              </v-row>

              <!-- Lista de itens -->
              <v-row class="mb-4">
                <v-col>
                  <v-radio-group v-model="session.selectedItem" column>
                    <v-radio v-for="(item, iIndex) in session.items" :key="iIndex" :label="item" :value="item"
                      class="mb-2">
                      <template v-slot:append>
                        <v-btn icon small color="red" @click.stop="removeItem(sIndex, iIndex)">
                          <v-icon small>mdi-close</v-icon>
                        </v-btn>
                      </template>
                    </v-radio>
                  </v-radio-group>
                </v-col>
              </v-row>

              <!-- Campo de descrição/justificativa -->
              <v-row class="mb-4">
                <v-col>
                  <v-textarea v-model="session.description" label="Descrição / Justificativa"
                    placeholder="Digite uma justificativa ou observação" outlined rows="3" clearable></v-textarea>
                </v-col>
              </v-row>

              <!-- Botão salvar sessão -->
              <v-row>
                <v-col>
                  <v-btn color="success" @click="save">
                    Salvar Sessão
                  </v-btn>
                </v-col>
              </v-row>

            </v-card>
          </v-col>
        </v-row>
      </v-container>
      <Loader />
    </v-main>
  </v-app>
</template>

<script>

import api from "@/plugins/axios";
import { useLoadingStore } from "@/stores/loading";

import Loader from "@/components/Loader.vue";



export default {
  data() {
    return {
      sessions: [],
      loadingStore: useLoadingStore()
    }
  },
  methods: {
    addSession() {
      this.sessions.push({
        name: '',
        newItem: '',
        items: [],
        selectedItem: null,
        description: ''
      })
    },
    removeSession(index) {
      this.sessions.splice(index, 1)
    },
    addItem(sessionIndex) {
      const session = this.sessions[sessionIndex]
      if (session.newItem.trim() !== '') {
        session.items.push(session.newItem.trim())
        session.newItem = ''
      }
    },
    removeItem(sessionIndex, itemIndex) {
      this.sessions[sessionIndex].items.splice(itemIndex, 1)
    },
    async save() {

      // await initCsrf(); // pega cookie CSRF
      const payload = this.sessions.map(s => ({
        name: s.name,
        items: s.items.length ? s.items : undefined,
        description: s.description || undefined,
      })).filter(s => s.name || s.items || s.description);

      await api.post('teste', { sessions: payload });
    },
    // async loadAPI(method, endpoint, server, params, token, apiKey, headers, queryParams) {
    //   let config = { headers: { "Content-Type": 'application/json' }, timeout: 300000 };

    //   if (token) {
    //     config.headers.Authorization = `${token}`;
    //   }

    //   if (apiKey) {
    //     config.headers.apikey = apiKey;
    //   }

    //   let ret;
    //   let url = server + endpoint;

    //   if (queryParams) {
    //     url = url + `?${queryParams}`;
    //   }

    //   let dados;
    //   try {
    //     if (method == 'POST') {
    //       ret = await api.post(url, params, config);
    //     } else {
    //       ret = await api.get(url, {
    //         params, // aqui vão os query params
    //         headers: config.headers, // aqui vão os headers
    //         timeout: config.timeout
    //       });
    //     }

    //     dados = { success: true, data: ret.data, err: '', url: url, message: 'SUCESSO' };
    //     return dados;

    //   } catch (err) {
    //     console.log(err);

    //     if (err.message) {
    //       dados = { success: false, data: err, err: err.message, url: url, message: 'ERRO' };
    //       console.log('Mensagem de erro: ', err.message);
    //     } else {
    //       dados = { success: false, data: err, err: 'loadAPI ERRO', url: url, message: 'API ERRO' };
    //       console.log('Mensagem de erro API: ', err.message);
    //     }
    //     return dados;
    //   }
    // },

    // gerarCurl(method, url, headers = {}, body = null) {
    //   let curl = [`curl -X ${method.toUpperCase()}`];

    //   // Adiciona headers
    //   for (const [key, value] of Object.entries(headers)) {
    //     curl.push(`-H "${key}: "`, value);
    //   }

    //   // Adiciona body (apenas se existir e for POST/PUT/PATCH)
    //   if (body && ['POST', 'PUT', 'PATCH'].includes(method.toUpperCase())) {
    //     const data = typeof body === "string" ? body : JSON.stringify(body);
    //     curl.push(`-d '${data}'`);
    //   }

    //   // Adiciona URL no final
    //   curl.push(`"${url}"`);

    //   return curl.join(" ");
    // }
  },
  mounted() {
    // this.loadAPI('GET', '/User/CargaSimples/v2', 'https://itrack.madeiramadeira.com.br', {}, null, 'QlnAVYhBlIoWOtgvnw2SNRgTWbEe1z1Gr3K', null, "token=41YIzpld%252B3rFKIwbpy9g%252FFvMKv%252Buaro8badWdwkVonqe9yUjdfBSUutNg36zKyPI9XtWT7mICJQsTFpfiYlo%252FQpoZ0NFbv1lAqAskvbtJlMqF7o1Qfc3UCx%252BRfzG4m%252FH&idStatusPK=1&start=23-08-2025&end=22-09-2025&danfe=35250901844555002711550500036805931675851476&nroFiscal=3680593")
    console.log(this.loadingStore);

  }
}
</script>

<style scoped>
h1 {
  font-weight: 600;
}

.v-card {
  background-color: #f9f9f9;
}

.v-radio {
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 4px;
}
</style>
