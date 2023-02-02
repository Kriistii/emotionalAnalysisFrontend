<template>
    <v-data-table
        :headers="headers"
        :items="prizes"
        sort-by="name"
        class="elevation-1"
    >
        <template v-slot:top>
        <v-toolbar
            flat
        >
            <v-toolbar-title>
                Wheel
            </v-toolbar-title>
            
            <v-divider
                class="mx-4"
                inset
                vertical
            ></v-divider>
            <v-select
              v-model="wheelNumber"
              :items="wheels"
              item-value="id"
              item-text="number"
              label="1"
              outlined
              single-line
              hide-details
              @change="changeWheel"
            >
            </v-select>
            
            <v-tooltip bottom>
              <template v-slot:activator="{ on, attrs }">
                <v-icon
                  color="primary"
                  dark
                  v-bind="attrs"
                  v-on="on"
                  @click="addWheel"
                >
                  mdi-plus
                </v-icon>
              </template>
              <span>Add wheel</span>
            </v-tooltip>

            <v-spacer></v-spacer>

            <v-dialog
                v-model="dialogDeleteWheel"
                max-width="520px"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-btn
                    color="error"
                    dark
                    class="mb-2"
                    v-bind="attrs"
                    v-on="on"
                >
                  <v-icon>mdi-delete</v-icon>
                  Wheel
                </v-btn>
              </template>
              <v-card>
                <v-card-title class="text-h5">Are you sure you want to delete the wheel?</v-card-title>
                <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="blue darken-1" text @click="closeDeleteWheel">Cancel</v-btn>
                <v-btn color="blue darken-1" text @click="deleteWheelConfirm">OK</v-btn>
                <v-spacer></v-spacer>
                </v-card-actions>
              </v-card>
            </v-dialog>
            
            <v-spacer></v-spacer>

            <v-dialog
                v-model="dialog"
                max-width="500px"
            >
            <template v-slot:activator="{ on, attrs }">
                <v-btn
                    color="primary"
                    dark
                    class="mb-2"
                    v-bind="attrs"
                    v-on="on"
                >
                    New Prize
                </v-btn>
            </template>
            <v-card>
                <v-card-title>
                <span class="text-h5">{{ formTitle }}</span>
                </v-card-title>

                <v-card-text>
                <v-container>
                    <v-row>
                    <v-col
                        cols="12"
                        sm="6"
                        md="4"
                    >
                        <v-text-field
                            v-model="editedItem.name"
                            label="Name"
                        ></v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="4"
                    >
                        <v-text-field
                            v-model="editedItem.description"
                            label="Description"
                        ></v-text-field>
                    </v-col>
                    <v-col
                        cols="12"
                        sm="6"
                        md="4"
                    >
                      <v-checkbox
                          v-model="editedItem.rare"
                          label="Rare"
                      ></v-checkbox>
                    </v-col>
                    </v-row>
                </v-container>
                </v-card-text>

                <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    color="blue darken-1"
                    text
                    @click="close"
                >
                    Cancel
                </v-btn>
                <v-btn
                    color="blue darken-1"
                    text
                    @click="save"
                >
                    Save
                </v-btn>
                </v-card-actions>
            </v-card>
            </v-dialog>
            <v-dialog v-model="dialogDeletePrize" max-width="500px">
            <v-card>
                <v-card-title class="text-h5">Are you sure you want to delete the prize?</v-card-title>
                <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="blue darken-1" text @click="closeDelete">Cancel</v-btn>
                <v-btn color="blue darken-1" text @click="deleteItemConfirm">OK</v-btn>
                <v-spacer></v-spacer>
                </v-card-actions>
            </v-card>
          </v-dialog>
        </v-toolbar>
        </template>
        <template v-slot:[`item.actions`]="{ item }">
        <v-icon
            small
            class="mr-2"
            @click="editItem(item)"
        >
            mdi-pencil
        </v-icon>
        <v-icon
            small
            @click="deleteItem(item)"
        >
            mdi-delete
        </v-icon>
        </template>
        <template v-slot:no-data>
        <v-btn
            color="primary"
            @click="initialize"
        >
            Reset
        </v-btn>
        </template>
    </v-data-table>
</template>

<script>
  export default {
    data: () => ({
      wheelNumber: '1',
      wheels: [],
      itemId: -1,
      dialog: false,
      dialogDeletePrize: false,
      dialogDeleteWheel: false,
      headers: [
        {
          text: 'Prize',
          align: 'start',
          sortable: false,
          value: 'name',
        },
        { text: 'Description', value: 'description' },
        { text: 'Rare', value: 'rare' },
        { text: 'Actions', value: 'actions', sortable: false },
      ],
      prizes: [],
      editedIndex: -1,
      editedItem: {
        id: -1,
        name: '',
        description: '',
        rare: false,
      },
      defaultItem: {
        name: '',
        description: '',
        rare: false,
      },
      message: '',
    }),

    computed: {
      formTitle () {
        return this.editedIndex === -1 ? 'New Item' : 'Edit Item'
      },
    },

    watch: {
      dialog (val) {
        val || this.close()
      },
      dialogDeletePrize (val) {
        val || this.closeDelete()
      },
      dialogDeleteWheel (val) {
        val || this.closeDeleteWheel()
      },
    },

    created () {
      this.initialize()
    },

    methods: {
      initialize () {
        makeCall("GET", process.env.VUE_APP_URL + "/api/employees/prizes/" + this.wheelNumber, null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 200) {
                        let data = JSON.parse(message);
                        
                        this.prizes = data;
                    } else {
                        alert("Error, bad request - prizes");
                    }
                }
            }
        )

        makeCall("GET", process.env.VUE_APP_URL + "/api/employees/getWheels", null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 200) {
                        this.wheels = []
                        let data = JSON.parse(message);

                        data = data.map(a => a.id)
                        data.forEach(element => {
                          this.wheels.push({
                            id: element,
                            number: data.indexOf(element) + 1
                          })
                        });
                    } else {
                        alert("Error, bad request - getWheels");
                    }
                }
            }
        )
      },

      editItem (item) {
        this.editedIndex = this.prizes.indexOf(item)
        this.editedItem = Object.assign({}, item)
        this.dialog = true

        this.itemId = item.id
      },

      deleteItem (item) {
        this.editedIndex = this.prizes.indexOf(item)
        this.editedItem = Object.assign({}, item)
        this.dialogDeletePrize = true

        this.itemId = item.id
      },

      deleteItemConfirm () {
        this.prizes.splice(this.editedIndex, 1)
        this.closeDelete()

        makeCall("POST", process.env.VUE_APP_URL + "/api/employees/delPrize/" + this.itemId, null,
          function(req){
            if (req.readyState === 4) {
              let message = req.responseText;

              if (req.status === 200) {
                  this.message = message;
              } else {
                  alert("Error, bad request - delPrize");
              }
            }
          }
        )
      },

      deleteWheelConfirm () {
        this.closeDeleteWheel()

        makeCall("POST", process.env.VUE_APP_URL + "/api/employees/delWheel/" + this.wheelNumber, null,
          (req) => {
            if (req.readyState === 4) {
              if (req.status === 200) {
                  this.wheelNumber = 1
                  this.initialize()
              } else {
                  alert("Error, bad request - delWheel");
              }
            }
          }
        )
      },

      close () {
        this.dialog = false
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem)
          this.editedIndex = -1
        })
      },

      closeDelete () {
        this.dialogDeletePrize = false
        this.$nextTick(() => {
          this.editedItem = Object.assign({}, this.defaultItem)
          this.editedIndex = -1
        })
      },

      closeDeleteWheel () {
        this.dialogDeleteWheel = false
      },

      save () {
        if (this.editedIndex > -1) { // Edit prize
          let editedItem = this.editedItem
          let editedIndex = this.editedIndex

          makeCall("POST", process.env.VUE_APP_URL + "/api/employees/editPrize/" + this.itemId, this.editedItem,
            (req) => {
              if (req.readyState === 4) {
                if (req.status === 200) {
                    Object.assign(this.prizes[editedIndex], editedItem)
                } else {
                    alert("Error, bad request - editPrize");
                }
              }
            }
          )
        } else { // Add prize
          console.log(this.wheelNumber)
          makeCall("POST", process.env.VUE_APP_URL + "/api/employees/newPrize/" + this.wheelNumber, this.editedItem,
            (req) => {
              if (req.readyState === 4) {
                let item = JSON.parse(req.responseText);

                if (req.status === 200) {
                    this.prizes.push(item)
                } else {
                    alert("Error, bad request - newPrize");
                }
              }
            }
          )
        }
        this.close()
      },

      addWheel () {
        makeCall("POST", process.env.VUE_APP_URL + "/api/employees/newWheel", null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 201) {
                      this.message = message;
                      this.initialize();
                    } else {
                      alert("Error, bad request - newWheel");
                    }
                }
            }
        )
      },

      changeWheel () {
        makeCall("GET", process.env.VUE_APP_URL + "/api/employees/prizes/" + this.wheelNumber, null, 
            (req) => {
                if (req.readyState === 4) {
                    let message = req.responseText;

                    if (req.status === 200) {
                        let data = JSON.parse(message);
                        
                        this.prizes = data;
                    } else {
                        alert("Error, bad request - prizes");
                    }
                }
            }
        )
      }
    },
  }

  function makeCall(method, url, element, cback) {
      var req = new XMLHttpRequest(); // visible by closure
      req.withCredentials = true;
      req.onreadystatechange = function() {
          cback(req)
      }; // closure
      req.open(method, url);
      if (element == null) {
          req.send();
      } else {
          req.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
          req.send(JSON.stringify(element));
      }
  }
</script>