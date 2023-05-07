<template>
    <div class="background">
      <div class="card" style="margin-bottom: 30px;">
        
      <h6 class="text-center">Istruzioni. Il presente questionario consiste di 21 gruppi di affermazioni. Per favore
                            legga attentamente le affermazioni di ciascun gruppo. Per ogni gruppo scelga quella che
                            meglio descrive come Lei si è sentito nelle ultime due settimane (incluso oggi). Faccia
                            una crocetta sul numero corrispondente all’affermazione da Lei scelta. Se più di una
                            affermazione dello stesso gruppo descrive ugualmente bene come Lei si sente, faccia
                            una crocetta sul numero più elevato per quel gruppo. È importante che non ci sono risposte giuste o sbagliate. Non si soffermi
                            troppo su ogni affermazione: la prima risposta è spesso la più
                            accurata. Grazie. </h6> 
      </div>
      <div class="card">
        <form @submit.prevent="submitForm">
            <div v-if="error" style="color: red;">
              {{ error.message }}
            </div>
            <h3 :style="{ color: error && error.question === 'tristezza' ? 'red' : 'inherit' }">Tristezza</h3>
            <div>
                <input type="radio" id="tristezza_0" value="0" v-model="tristezza">
                <label for="tristezza_0">Non mi sento triste</label>
            </div>
            <div>
                <input type="radio" id="tristezza_1" value="1" v-model="tristezza">
                <label for="tristezza_1">Mi sento triste per la maggior parte del tempo</label>
            </div>
            <div>
                <input type="radio" id="tristezza_2" value="2" v-model="tristezza">
                <label for="tristezza_2">Mi sento sempre triste</label>
            </div>
            <div>
                <input type="radio" id="tristezza_3" value="3" v-model="tristezza">
                <label for="tristezza_3">Mi sento così triste o infelice da non poterlo sopportare</label>
            </div>
            <h3 :style="{ color: error && error.question === 'pessimismo' ? 'red' : 'inherit' }">Pessimismo</h3>
            <div>
                <input type="radio" id="pessimismo_0" value="0" v-model="pessimismo">
                <label for="pessimismo_0">Non sono scoraggiato riguardo al mio futuro</label>
            </div>
            <div>
                <input type="radio" id="pessimismo_1" value="1" v-model="pessimismo">
                <label for="pessimismo_1">Mi sento più scoraggiato riguardo al mio futuro rispetto al solito</label>
            </div>
            <div>
                <input type="radio" id="pessimismo_2" value="2" v-model="pessimismo">
                <label for="pessimismo_2">Non mi aspetto nulla di buono per me</label>
            </div>
            <div>
                <input type="radio" id="pessimismo_3" value="3" v-model="pessimismo">
                <label for="pessimismo_3">Sento che il mio futuro è senza speranza e che continuerà a peggiorare</label>
            </div>
        
            <h3 :style="{ color: error && error.question === 'fallimento' ? 'red' : 'inherit' }">Fallimento</h3>
            <div>
                <input type="radio" id="fallimento_0" value="0" v-model="fallimento">
                <label for="fallimento_0">Non mi sento un fallito</label>
            </div>
            <div>
                <input type="radio" id="fallimento_1" value="1" v-model="fallimento">
                <label for="fallimento_1">Ho fallito più di quanto avrei dovuto</label>
            </div>
            <div>
                <input type="radio" id="fallimento_2" value="2" v-model="fallimento">
                <label for="fallimento_2">Se ripenso alla mia vita riesco a vedere solo una serie di fallimenti</label>
            </div>
            <div>
                <input type="radio" id="fallimento_3" value="3" v-model="fallimento">
                <label for="fallimento_3">
                  Ho la sensazione di essere un fallimento totale come persona.</label>
            </div>
             <h3 :style="{ color: error && error.question === 'perdita_di_piacere' ? 'red' : 'inherit' }">Perdita di piacere</h3>
            <div>
                <input type="radio" id="piacere_0" value="0" v-model="perdita_di_piacere">
                <label for="piacere_0">Traggo lo stesso piacere di sempre dalle cose che faccio.</label>
            </div>
            <div>
                <input type="radio" id="piacere_1" value="1" v-model="perdita_di_piacere">
                <label for="piacere_1">Non traggo più piacere dalle cose come un tempo.</label>
            </div>
            <div>
                <input type="radio" id="piacere_2" value="2" v-model="perdita_di_piacere">
                <label for="piacere_2">Traggo molto poco piacere dalle cose che di solito mi divertivano.</label>
            </div>
            <div>
                <input type="radio" id="piacere_3" value="3" v-model="perdita_di_piacere">
                <label for="piacere_3">Non riesco a trarre alcun piacere dalle cose che una volta mi piacevano.</label>
            </div>

            <h3 :style="{ color: error && error.question === 'senso_di_colpa' ? 'red' : 'inherit' }">Senso di colpa</h3>
            <div>
            <input type="radio" id="colpa_0" value="0" v-model="senso_di_colpa">
            <label for="colpa_0">Non mi sento particolarmente in colpa</label>
            </div>
            <div>
            <input type="radio" id="colpa_1" value="1" v-model="senso_di_colpa">
            <label for="colpa_1">Mi sento in colpa per molte cose che ho fatto o che avrei dovuto fare</label>
            </div>
            <div>
            <input type="radio" id="colpa_2" value="2" v-model="senso_di_colpa">
            <label for="colpa_2">Mi sento molto spesso in colpa</label>
            </div>
            <div>
            <input type="radio" id="colpa_3" value="3" v-model="senso_di_colpa">
            <label for="colpa_3">Mi sento sempre in colpa</label>
            </div>
            <h3 :style="{ color: error && error.question === 'sentimenti_di_punizione' ? 'red' : 'inherit' }">Sentimenti di punizione</h3>
            <div>
            <input type="radio" id="punizione_0" value="0" v-model="sentimenti_di_punizione">
            <label for="punizione_0">Non mi sento come se stessi subendo una punizione</label>
            </div>
            <div>
            <input type="radio" id="punizione_1" value="1" v-model="sentimenti_di_punizione">
            <label for="punizione_1">Sento che potrei essere punito</label>
            </div>
            <div>
            <input type="radio" id="punizione_2" value="2" v-model="sentimenti_di_punizione">
            <label for="punizione_2">Mi aspetto di essere punito</label>
            </div>
            <div>
            <input type="radio" id="punizione_3" value="3" v-model="sentimenti_di_punizione">
            <label for="punizione_3">Mi sento come se stessi subendo una punizione</label>
            </div>
            <h3 :style="{ color: error && error.question === 'autostima' ? 'red' : 'inherit' }">Autostima</h3>
            <div>
                <input type="radio" id="autostima_0" value="0" v-model="autostima">
                <label for="autostima_0">Considero me stesso come ho sempre fatto</label>
            </div>
            <div>
                <input type="radio" id="autostima_1" value="1" v-model="autostima">
                <label for="autostima_1">Credo meno in me stesso</label>
            </div>
            <div>
                <input type="radio" id="autostima_2" value="2" v-model="autostima">
                <label for="autostima_2">Sono deluso di me stesso</label>
            </div>
            <div>
                <input type="radio" id="autostima_3" value="3" v-model="autostima">
                <label for="autostima_3">Mi detesto</label>
            </div>
            <h3 :style="{ color: error && error.question === 'autocritica' ? 'red' : 'inherit' }">Autocritica</h3>
            <div>
                <input type="radio" id="autocritica_0" value="0" v-model="autocritica">
                <label for="autocritica_0">Non mi critico né mi biasimo più del solito</label>
            </div>
            <div>
                <input type="radio" id="autocritica_1" value="1" v-model="autocritica">
                <label for="autocritica_1">Mi critico più spesso del solito</label>
            </div>
            <div>
                <input type="radio" id="autocritica_2" value="2" v-model="autocritica">
                <label for="autocritica_2">Mi critico per tutte le mie colpe</label>
            </div>
            <div>
                <input type="radio" id="autocritica_3" value="3" v-model="autocritica">
                <label for="autocritica_3">Mi biasimo per ogni cosa brutta che mi accade</label>
            </div>
            <h3 :style="{ color: error && error.question === 'suicidio' ? 'red' : 'inherit' }">Suicidio</h3>
            <div>
            <input type="radio" id="su_0" value="0" v-model="suicidio">
            <label for="su_0">Non ho alcun pensiero suicida</label>
            </div>
            <div>
            <input type="radio" id="su_1" value="1" v-model="suicidio">
            <label for="su_1">Ho pensieri suicidi ma non li realizzerei</label>
            </div>
            <div>
            <input type="radio" id="su_2" value="2" v-model="suicidio">
            <label for="su_2">Sento che starei meglio se morissi</label>
            </div>
            <div>
            <input type="radio" id="su_3" value="3" v-model="suicidio">
            <label for="su_3">Se mi si presentasse l’occasione, non esiterei ad uccidermi</label>
            </div>
            <h3 :style="{ color: error && error.question === 'pianto' ? 'red' : 'inherit' }">Pianto</h3>
            <div>
                <input type="radio" id="pianto_0" value="0" v-model="pianto">
                <label for="pianto_0">Non piango più del solito</label>
            </div>
            <div>
                <input type="radio" id="pianto_1" value="1" v-model="pianto">
                <label for="pianto_1">Piango più del solito</label>
            </div>
            <div>
                <input type="radio" id="pianto_2" value="2" v-model="pianto">
                <label for="pianto_2">Piango per ogni minima cosa</label>
            </div>
            <div>
                <input type="radio" id="pianto_3" value="3" v-model="pianto">
                <label for="pianto_3">Ho spesso voglia di piangere ma non ci riesco</label>
            </div>
            <h3 :style="{ color: error && error.question === 'agitazione' ? 'red' : 'inherit' }">Agitazione</h3>
            <div>
                <input type="radio" id="agitazione_0" value="0" v-model="agitazione">
                <label for="agitazione_0">Non mi sento più agitato o teso del solito</label>
            </div>
            <div>
                <input type="radio" id="agitazione_1" value="1" v-model="agitazione">
                <label for="agitazione_1">Mi sento più agitato o teso del solito</label>
            </div>
            <div>
                <input type="radio" id="agitazione_2" value="2" v-model="agitazione">
                <label for="agitazione_2">Sono così nervoso o agitato al punto che mi è difficile rimanere fermo</label>
            </div>
            <div>
                <input type="radio" id="agitazione_3" value="3" v-model="agitazione">
                <label for="agitazione_3">Sono così nervoso o agitato che devo continuare a muovermi o fare qualcosa</label>
            </div>
            <h3 :style="{ color: error && error.question === 'perdita_di_interessi' ? 'red' : 'inherit' }">Perdita di interessi</h3>
            <div>
                <input type="radio" id="interessi_0" value="0" v-model="perdita_di_interessi">
                <label for="interessi_0">Non ho perso interesse verso le altre persone o verso le attività</label>
            </div>
            <div>
                <input type="radio" id="interessi_1" value="1" v-model="perdita_di_interessi">
                <label for="interessi_1">Sono meno interessato agli altri o alle cose rispetto a prima</label>
            </div>
            <div>
                <input type="radio" id="interessi_2" value="2" v-model="perdita_di_interessi">
                <label for="interessi_2">Ho perso la maggior parte dell’interesse verso le altre persone o cose</label>
            </div>
            <div>
                <input type="radio" id="interessi_3" value="3" v-model="perdita_di_interessi">
                <label for="interessi_3">Mi risulta difficile interessarmi a qualsiasi cosa</label>
            </div>
            <h3 :style="{ color: error && error.question === 'indecisione' ? 'red' : 'inherit' }">Indecisione</h3>
            <div>
            <input type="radio" id="indecisione_0" value="0" v-model="indecisione">
            <label for="indecisione_0">Prendo decisioni come sempre.</label>
            </div>
            <div>
            <input type="radio" id="indecisione_1" value="1" v-model="indecisione">
            <label for="indecisione_1">Trovo più difficoltà del solito nel prendere decisioni.</label>
            </div>
            <div>
            <input type="radio" id="indecisione_2" value="2" v-model="indecisione">
            <label for="indecisione_2">Ho molte più difficoltà nel prendere decisioni rispetto al solito.</label>
            </div>
            <div>
            <input type="radio" id="indecisione_3" value="3" v-model="indecisione">
            <label for="indecisione_3">Non riesco a prendere nessuna decisione.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'senso_di_inutilità' ? 'red' : 'inherit' }">Senso di inutilità</h3>
            <div>
            <input type="radio" id="inutilità_0" value="0" v-model="senso_di_inutilità">
            <label for="inutilità_0">Non mi sento inutile.</label>
            </div>
            <div>
            <input type="radio" id="inutilità_1" value="1" v-model="senso_di_inutilità">
            <label for="inutilità_1">Non mi sento valido e utile come un tempo.</label>
            </div>
            <div>
            <input type="radio" id="inutilità_2" value="2" v-model="senso_di_inutilità">
            <label for="inutilità_2">Mi sento più inutile delle altre persone.</label>
            </div>
            <div>
            <input type="radio" id="inutilità_3" value="3" v-model="senso_di_inutilità">
            <label for="inutilità_3">Mi sento completamente inutile su qualsiasi cosa.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'perdita_di_energia' ? 'red' : 'inherit' }">Perdita di energia</h3>
            <div>
            <input type="radio" id="energia_0" value="0" v-model="perdita_di_energia">
            <label for="energia_0">Ho la stessa energia di sempre.</label>
            </div>
            <div>
            <input type="radio" id="energia_1" value="1" v-model="perdita_di_energia">
            <label for="energia_1">Ho meno energia del solito.</label>
            </div>
            <div>
            <input type="radio" id="energia_2" value="2" v-model="perdita_di_energia">
            <label for="energia_2">Non ho energia sufficiente per fare la maggior parte delle cose.</label>
            </div>
            <div>
            <input type="radio" id="energia_3" value="3" v-model="perdita_di_energia">
            <label for="energia_3">Ho così poca energia che non riesco a fare nulla.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'sonno' ? 'red' : 'inherit' }">Sonno</h3>
            <div>
            <input type="radio" id="sonno_0" value="0" v-model="sonno">
            <label for="sonno_0">Non ho notato alcun cambiamento nel mio modo di dormire.</label>
            </div>
            <div>
            <input type="radio" id="sonno_1a" value="1" v-model="sonno">
            <label for="sonno_1a">Dormo un po’ più del solito.</label>
            </div>
            <div>
            <input type="radio" id="sonno_1b" value="2" v-model="sonno">
            <label for="sonno_1b">Dormo un po’ meno del solito.</label>
            </div>
            <div>
            <input type="radio" id="sonno_2a" value="3" v-model="sonno">
            <label for="sonno_2a">Dormo molto più del solito.</label>
            </div>
            <div>
            <input type="radio" id="sonno_2b" value="4" v-model="sonno">
            <label for="sonno_2b">Dormo molto meno del solito.</label>
            </div>
            <div>
            <input type="radio" id="sonno_3a" value="5" v-model="sonno">
            <label for="sonno_3a">Dormo quasi tutto il giorno.</label>
            </div>
            <div>
            <input type="radio" id="sonno_3b" value="6" v-model="sonno">
            <label for="sonno_3b">Mi sveglio 1-2 ore prima e non riesco a riaddormentarmi.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'appetito' ? 'red' : 'inherit' }">Appetito</h3>
            <div>
            <input type="radio" id="appetito_0" value="0" v-model="appetito">
            <label for="appetito_0">Non ho notato alcun cambiamento nel mio appetito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_1a" value="1" v-model="appetito">
            <label for="appetito_1a">Il mio appetito è un po’ diminuito rispetto al solito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_1b" value="2" v-model="appetito">
            <label for="appetito_1b">Il mio appetito è un po’ aumentato rispetto al solito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_2a" value="3" v-model="appetito">
            <label for="appetito_2a">Il mio appetito è molto diminuito rispetto al solito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_2b" value="4" v-model="appetito">
            <label for="appetito_2b">Il mio appetito è molto aumentato rispetto al solito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_3a" value="5" v-model="appetito">
            <label for="appetito_3a">Non ho per niente appetito.</label>
            </div>
            <div>
            <input type="radio" id="appetito_3b" value="6" v-model="appetito">
            <label for="appetito_3b">Mangerei in qualsiasi momento.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'concentrazione' ? 'red' : 'inherit' }">Concentrazione</h3>
            <div>
            <input type="radio" id="concentrazione_0" value="0" v-model="concentrazione">
            <label for="concentrazione_0">Riesco a concentrarmi come sempre.</label>
            </div>
            <div>
            <input type="radio" id="concentrazione_1" value="1" v-model="concentrazione">
            <label for="concentrazione_1">Non riesco a concentrarmi come al solito.</label>
            </div>
            <div>
            <input type="radio" id="concentrazione_2" value="2" v-model="concentrazione">
            <label for="concentrazione_2">Trovo difficile concentrarmi per molto tempo.</label>
            </div>
            <div>
            <input type="radio" id="concentrazione_3" value="3" v-model="concentrazione">
            <label for="concentrazione_3">Non riesco a concentrarmi su nulla.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'fatica' ? 'red' : 'inherit' }">Fatica</h3>
            <div>
            <input type="radio" id="fatica_0" value="0" v-model="fatica">
            <label for="fatica_0">Non sono più stanco o affaticato del solito.</label>
            </div>
            <div>
            <input type="radio" id="fatica_1" value="1" v-model="fatica">
            <label for="fatica_1">Mi stanco e mi affatico più facilmente del solito.</label>
            </div>
            <div>
            <input type="radio" id="fatica_2" value="2" v-model="fatica">
            <label for="fatica_2">Sono così stanco e affaticato che non riesco a fare molte delle cose che facevo prima.</label>
            </div>
            <div>
            <input type="radio" id="fatica_3" value="3" v-model="fatica">
            <label for="fatica_3">Sono talmente stanco e affaticato che non riesco più a fare nessuna delle cose che facevo prima.</label>
            </div>
            <h3 :style="{ color: error && error.question === 'sesso' ? 'red' : 'inherit' }">Sesso</h3>
            <div>
            <input type="radio" id="sesso_0" value="0" v-model="sesso">
            <label for="sesso_0">Non ho notato alcun cambiamento recente nel mio interesse verso il sesso.</label>
            </div>
            <div>
            <input type="radio" id="sesso_1" value="1" v-model="sesso">
            <label for="sesso_1">Sono meno interessato al sesso rispetto a prima.</label>
            </div>
            <div>
            <input type="radio" id="sesso_2" value="2" v-model="sesso">
            <label for="sesso_2">Ora sono molto meno interessante al sesso.</label>
            </div>
            <div>
            <input type="radio" id="sesso_3" value="3" v-model="sesso">
            <label for="sesso_3">Ho completamente perso l’interesse verso il sesso.</label>
            </div>
            <div class=" pb-4 mb-4" style="text-align:center">
                  <button type="button" @click="submitForm" class="btn btn-primary" style="background-color: #b7b7ea !important; border-color: #b7b7ea; color: white;">Submit</button>
              </div> 
            </form>
      </div>
    </div>
  </template>
  
  
  <script>
  import axiosPrivate from 'axios'
  export default {
      name: "BDIQuestionnaireView",
    data() {
        return {
          tristezza: null,
          pessimismo: null,
          fallimento: null,
          perdita_di_piacere: null,
          senso_di_colpa: null,
          sentimenti_di_punizione: null,
          autostima: null,
          autocritica: null,
          suicidio: null,
          pianto: null,
          agitazione: null,
          perdita_di_interessi: null,
          indecisione: null,
          senso_di_inutilità: null,
          perdita_di_energia: null,
          sonno: null,
          appetito: null,
          concentrazione: null,
          fatica: null,
          sesso: null,
          error: null,
        }
        },
        async mounted() {
          let step = localStorage.getItem("step")
          if(step != 2) {
            this.$router.push('/')
          }
      },
    methods: {
      scrollToTop() {
      window.scrollTo(0, 0);
    },
      submitForm() {
        {
          if (
          !this.tristezza ||
          !this.pessimismo ||
          !this.fallimento ||
          !this.perdita_di_piacere ||
          !this.senso_di_colpa ||
          !this.sentimenti_di_punizione ||
          !this.autostima ||
          !this.autocritica ||
          !this.suicidio ||
          !this.pianto ||
          !this.agitazione ||
          !this.perdita_di_interessi ||
          !this.indecisione ||
          !this.senso_di_inutilità ||
          !this.perdita_di_energia ||
          !this.sonno ||
          !this.appetito ||
          !this.concentrazione ||
          !this.fatica ||
          !this.sesso
          ) {
            this.error = {
              message: 'Si prega di completare tutte le domande.',
              question: !this.tristezza ? 'tristezza' :
                        !this.pessimismo ? 'pessimismo' :
                        !this.fallimento ? 'fallimento' :
                        !this.perdita_di_piacere ? 'perdita_di_piacere' :
                        !this.senso_di_colpa ? 'senso_di_colpa' :
                        !this.sentimenti_di_punizione ? 'sentimenti_di_punizione' :
                        !this.autostima ? 'autostima' :
                        !this.autocritica ? 'autocritica' :
                        !this.suicidio ? 'suicidio' :
                        !this.pianto ? 'pianto' :
                        !this.agitazione ? 'agitazione' :
                        !this.perdita_di_interessi ? 'perdita_di_interessi' :
                        !this.indecisione ? 'indecisione' :
                        !this.senso_di_inutilità ? 'senso_di_inutilità' :
                        !this.perdita_di_energia ? 'perdita_di_energia' :
                        !this.sonno ? 'sonno' :
                        !this.appetito ? 'appetito' :
                        !this.concentrazione ? 'concentrazione' :
                        !this.fatica ? 'fatica' :
                        !this.sesso ? 'sesso' :
                        null
            };
            this.scrollToTop();
            console.log(this.error);
            return;
          }
          this.error = null;
          const formData = new FormData();
    
          formData.append( 'question', this.tristezza);
          formData.append( 'question',this.pessimismo);
          formData.append( 'question',this.fallimento);
          formData.append( 'question',this.perdita_di_piacere);
          formData.append( 'question',this.senso_di_colpa);
          formData.append( 'question',this.sentimenti_di_punizione);
          formData.append( 'question',this.autostima);
          formData.append( 'question',this.autocritica);
          formData.append( 'question',this.suicidio);
          formData.append( 'question',this.pianto);
          formData.append( 'question',this.agitazione);
          formData.append( 'question',this.perdita_di_interessi);
          formData.append( 'question',this.indecisione);
          formData.append( 'question',this.senso_di_inutilità);
          formData.append( 'question',this.perdita_di_energia);
          formData.append( 'question',this.sonno);
          formData.append( 'question',this.appetito);
          formData.append( 'question',this.concentrazione);
          formData.append( 'question',this.fatica);
          formData.append( 'question',this.sesso);
          formData.append('employee', JSON.parse(localStorage.getItem("employee")).id)
          axiosPrivate.post('/employees/bdi', 
            formData
          ,
          {
            headers: {
              Authorization: "Bearer " + localStorage.getItem("access_token"),
            }
          }).then(response => {
            console.log(response);
            localStorage.setItem('step', 3)
            this.$router.push('/bai')
          this.scrollToTop()
          })
          .catch(error => {
            console.error(error);
            // handle error response from backend
          });
        
        }
    }
      }
    
  }
  </script>
  <style scoped>
  .card {
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    padding: 10px;
    margin: 0 auto; 
    max-width: 1200px; 
  }
  
  .background {
    padding-top: 40px;
    padding-bottom: 40px;
  }
  
  
  .question-container {
    margin-bottom: 10px;
  }
  
  .field-label {
    font-weight: bold;
    margin-bottom: 5px;
  }
  
  .option-labels-container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    margin-bottom: 5px;
  }
  
  .options-container {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    margin-bottom: 10px;
  }
  
  .option-label {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-right: 20px;
  }
  
  .option-label input[type="radio"] {
    margin-right: 5px;
  }
  .submit-button {
    color: white;
    border: none;
    border-radius: 4px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
  }
  
  input[type="radio"] {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    border: 2px solid #b7b7ea;
    border-radius: 50%;
    width: 15px;
    height: 15px;
    margin: 5px;
    outline: none;
    transition-duration: 0.3s;
  }
  
  input[type="radio"]:checked {
    background-color: #b7b7ea;
  }
  
  
  
  </style>
  
  
  
  
  
  
  
  
  