<template>
  <div class="background">
    <div class="card">
      <h4 class="card-title">Informazioni Generali</h4>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="age">Età:</label>
          <div class="d-flex justify-content-center">
            <input id="age" v-model.number="form.age" type="number" class="form-control" required>
            
          </div>     
          <span class="errors" v-if="errors.age">{{ errors.age }}</span>
      </div>

      <div class="form-group">
          <label>Educazione:</label>
          <select v-model="form.education" class="form-control" required>
            <option value="" disabled selected>Seleziona Educazione</option>
            <option value="licenza media">Licenza Media</option>
            <option value="diploma di istituto superiore">Diploma di Istituto Superiore</option>
            <option value="laurea triennale">Laurea Triennale</option>
            <option value="laurea magistrale">Laurea Magistrale</option>
            <option value="specializzazioni post laurea magistrale">Specializzazioni post laurea magistrale (e.g., Master, Dottorato)</option>
          </select>
          <span class="errors" v-if="errors.education">{{ errors.education }}</span>
      </div>

      <div class="form-group">
          <label>Facoltà:</label>
          <select  v-model="form.faculty" class="form-control" required >
            <option value="" disabled selected>Seleziona Facoltà</option>
            <option value="Economia">Economia</option>
            <option value="Statistica">Statistica</option>
            <option value="Giurisprudenza">Giurisprudenza</option>
            <option value="Medicina">Medicina</option>
            <option value="Psicologia">Psicologia</option>
            <option value="Scienze naturali">Scienze naturali</option>
            <option value="Scienze della formazione">Scienze della formazione</option>
            <option value="Sociologia">Sociologia</option>
            <option value="Storia">Storia</option>
            <option value="Filosofia">Filosofia</option>
            <option value="Lettere">Lettere</option>
            <option value="Ingegneria">Ingegneria</option>
            <option value="Architettura">Architettura</option>
            <option value="Altro">Altro</option>
          </select>
          <span class="errors" v-if="errors.faculty">{{ errors.faculty }}</span>
        </div>


        <div class="form-group">
          <label>Gender:</label>
          <div class="d-flex justify-content-between">
            <label for="male">
              <input id="gender" v-model="form.gender" type="radio" value="M" required> Maschio
            </label>
            <label for="female">
              <input id="gender" v-model="form.gender" type="radio" value="F" required> Femmina
            </label>
            <label for="other">
              <input id="gender" v-model="form.gender" type="radio" value="O" required> Altro
            </label>
          </div>
            <span class="errors" v-if="errors.gender">{{ errors.gender }}</span>
        </div>
        <div class="form-group">
          <input type="checkbox" v-model="form.acceptTerms" required>
          <label for="acceptTerms" class="ml-2"> Accetto i <a href="#" @click.prevent="openModal">Termini e Condizioni</a></label>
          <br><span class="errors" v-if="errors.acceptTerms">{{ errors.acceptTerms }}</span>
        </div>
        <div class="text-center">
          <button type="submit" class="btn btn-primary center" @click="submitForm">Invia</button>
        </div>

      </form>
    </div>

    <b-modal
      ref="my-modal"
      hide-footer
      centered
      no-close-on-esc
      no-close-on-backdrop
      hide-header-close
    >
      <div class="d-block">
        <h5 class="text-success">
          Grazie per aver completato questo questionario!
        </h5>
      </div>
      <b-button class="mt-3" variant="outline-success" block @click="hideModal">Vai alla pagina principale</b-button>
    </b-modal>

    <b-modal
      ref="consent-modal"
      hide-footer
      centered
      no-close-on-esc
      no-close-on-backdrop
      hide-header-close
    >
      <div class="d-block">
        <h5 class="text-info">Termini e condizioni</h5>
      </div>
      <div class="modal-content">
        <div class="modal-body">
          Ricerche “a rischio minimo”<br>
          DOCUMENTO INFORMATIVO<br>
          TITOLO DELLO STUDIO: MODELLI DI APPRENDIMENTO AUTOMATIZZATI PER IL RICONOSCIMENTO DELLE EMOZIONI. UNO STUDIO PRELIMINARE.<br>
          Gentile signora/e <br>
          Vorremmo proporLe di partecipare ad un tipo di ricerca che definiamo “studio a rischio minimo”. Di seguito condividiamo con Lei informazioni sulle caratteristiche dello studio e sul possibile utilizzo dei dati che La riguardano affinché Lei possa decidere in assoluta libertà se partecipare.<br>
          <br>
          Cosa intendiamo per “studio a rischio minimo” ?<br>
          Nell’ambito delle attività di ricerca del Dipartimento di Psicologia dell’università di Milano-Bicocca, si intende per “studio a rischio minimo” uno studio che comporta procedure caratterizzate da un rischio paragonabile a quello delle normali attività della vita quotidiana (ad esempio percepire degli stimoli ambientali come un rumore o una voce). Gli studi a “rischio minimo” vengono vagliati da un’apposita Commissione interna al Dipartimento di Psicologia, che opera sotto il controllo del Comitato Etico di Ateneo. <br>
          <br>
          Qual è lo scopo di questo studio? <br>
          Lo scopo generale del presente studio è quello di validare l’accuratezza di modelli automatizzati di apprendimento nel riconoscere le emozioni di base nella popolazione generale e non clinica.<br>
          <br>
          Come si articola lo studio? <br>
          La procedura prevede due sessioni sperimentali da svolgere al computer nei Laboratori del Dipartimento di Psicologia. Attraverso un’applicazione sviluppata ad hoc, le verrà chiesto di rievocare degli episodi di vita personale a valenza emotiva durante audio e videoregistrazione degli stessi. Dalle registrazioni verranno estratti degli indici (contenuto semantico, prosodia ed espressioni del volto) che saranno analizzati dagli algoritmi di machine-learning per validarne l’accuratezza nel riconoscere le emozioni oggetto di indagine del presente studio (felicità, tristezza, paura o ansia, tranquillità e rabbia). Le videoregistrazioni verranno visionate anche da psicoterapeuti professionisti che, per ciascun episodio, esprimeranno un giudizio circa la presenza/assenza ed intensità delle emozioni target. La prima sessione prevede la somministrazione di una batteria di questionari self-report, utilizzati a scopo di ricerca e non diagnostico. I risultati dei questionari verranno correlati con le valutazioni espresse dagli psicoterapeuti professionisti e con l’accuratezza degli algoritmi di machine learning.<br>
          La durata della prima sessione è pari a 45 minuti, quella della seconda 30.<br>
          Lei è obbligato/a a partecipare allo studio?<br>
          No, la Sua partecipazione è completamente libera. Inoltre, se in qualsiasi momento Lei dovesse cambiare idea e volesse ritirarsi, è libero/a di farlo.<br>
          <br>
          Altre informazioni importanti<br>
          La informiamo che lo studio verrà condotto nel rispetto dei principi etici della "Dichiarazione di Helsinki" e della Convenzione sui diritti dell’uomo e la biomedicina (Convenzione di Oviedo). 
          <br>
          A chi chiedere ulteriori informazioni e/o approfondimenti?<br>
          Se desiderasse ulteriori informazioni su questo studio può contattare i ricercatori coinvolti nello studio, indicati di seguito.
          Leonor Josefina Romero Lauro leonor.romero1@unimib.it <br>
          Alessandra Vergallito alessandra.vergallito@unimib.it<br>
          Lilia Del Mauro l.delmauro@campus.unimib.it<br>
          <br>
          <br>
          Modulo di trattamento dei dati personali per scopi scientifici_Maggiorenne_04.02.2019
          <br>
          INFORMATIVA<br>
          Gentile Signore/a,<br>
          la informiamo, ai sensi dell’art. 13 del Regolamento UE 2016/679 (di seguito, GDPR), che il trattamento dei Suoi dati personali, delle informazioni che La riguardano, delle altre categorie particolari di dati, raccolti nel corso dello studio, sarà improntato al rispetto dei diritti e delle libertà fondamentali e ai principi di correttezza, liceità, trasparenza, minimizzazione dei dati, esattezza, integrità e riservatezza   e potrà essere svolto in via manuale o in via elettronica o comunque con l’ausilio di strumenti informatizzati o automatizzati.<br>
          In particolare, in riferimento ai dati personali che rivelino l'origine etnica, le convinzioni religiose, filosofiche, le opinioni politiche, l’appartenenza sindacale, nonché a trattare dati genetici, dati biometrici, intesi ad identificare in modo univoco una persona, dati relativi alla salute o alla vita sessuale o l’orientamento sessuale  , La informiamo che:<br>
          ●	I dati liberamente conferiti saranno utilizzati solo per scopo di studi e di ricerca e non verranno comunicati o diffusi  ;<br>
          ●	Il Titolare del trattamento, cioè l’organismo che determina come e perché i suoi dati siano trattati, è l’Università degli Studi di Milano - Bicocca, con sede in Piazza dell’Ateneo Nuovo 1, 20126 Milano, nella persona del Rettore Prof.ssa Giovanna Iannantuoni, suo Legale Rappresentante, (d’ora in avanti: Titolare).<br>
           Potrà rivolgersi al Titolare scrivendo all’indirizzo fisico sopra riportato o inviando una e-mail a rettorato@unimib.itoppure una PEC a ateneo.bicocca@pec.unimib.it;<br>
          ●	Il Responsabile della Protezione Dati (d’ora in avanti, RPD) a cui si potrà rivolgere per tutte le questioni relative all’esercizio dei suoi diritti derivanti dal GDPR. Il RPD è la Dott.ssa Emanuela Mazzotta, che può essere contattata all’indirizzo di posta elettronica rpd@unimib.it o alla PEC rpd@pec.unimib.it;<br>
          ●	Il Responsabile del trattamento è la Prof.ssa Leonor Romero Lauro <br>
          ●	Il conferimento dei dati è facoltativo e l’eventuale rifiuto a fornire tali dati potrebbe comportare solo l’interruzione della Sua partecipazione allo studio/progetto di ricerca;<br>
          ●	Salvo le eccezioni previste dal Regolamento per l’uso dei dati a fini di ricerca scientifica (Articolo 89 del GDPR e All. A.4 del D.Lgs n. 196/2003), Lei ha diritto in ogni momento di:<br>
          ❖	Accedere ai suoi dati personali e ottenere conferma dell’esistenza o meno di dati personali che La riguardano;<br>
          ❖	Ottenere la rettifica o la cancellazione dei dati o la limitazione del relativo trattamento;<br>
          ❖	Se i dati sono in formato elettronico, richiederne la portabilità;<br>
          ❖	Opporsi per motivi legittimi al trattamento;<br>
          ❖	Proporre reclamo all'autorità di controllo.<br>
          Al riguardo, Lei potrà far valere i suoi diritti rivolgendosi al Titolare del Trattamento e/o all’RPD dell’Ateneo.
          <br>●	Ai sensi del GDPR, i dati verranno conservati per un periodo non superiore a 2 anni presso l’ufficio della Prof.ssa Leonor Romero Lauro (3123) sotto la responsabilità del Titolare del Trattamento  .
          <br>
          Consenso al trattamento di particolari dati personali di cui all’art. 9 del GDPR.
          <br>
          IL/LA SOTTOSCRITTO/A
          <br>
          acquisite le informazioni fornite dal titolare del trattamento con l’informativa che precede e consapevole, in particolare, che il trattamento riguarderà “particolari dati personali di cui all’art. 9 del GDPR”,
          <br>
            ☐ ACCONSENTE
            <br>
            ☐ NON ACCONSENTE
            <br>
          al trattamento dei dati necessari allo svolgimento dello studio/progetto di ricerca.
          <br>
          <br>
            Luogo e data _________________________
            <br>
            <br>
            Firma_______________________________
        </div>
      </div>
      <b-button class="mt-3" variant="outline-success" block @click="closeModal">Chiudi</b-button>
</b-modal>
  </div>
</template>

<script>
import { axiosPrivate } from "../common/axiosPrivate";

export default {
  name: "FirstQuestionnaireView",
  
  data() {
  return {
    form: {
      gender: '',
      age: '',
      education: '',
      faculty: '',
    },
    errors: {},
  }
},
  methods: {
    mounted() {
      let step = localStorage.getItem("step");
      console.log(1)
      console.log(step)
      if(step != 0) {
        this.$router.push('/')
      }
  },
  openModal() {
    this.$refs["consent-modal"].show();
  },
  closeModal() {
    this.$refs["consent-modal"].hide();
  },
  validateForm() {
      let isValid = true;
      this.errors = {};

      if (!this.form.age) {
        this.errors.age = 'Inserisci la tua età';
        isValid = false;
      } else if (this.form.age < 18 || this.form.age > 80) {
        this.errors.age = 'L\'età deve essere compresa tra i 18 e gli 80 anni';
        isValid = false;
      }

      if (!this.form.education) {
        this.errors.education = 'Seleziona la tua educazione';
        isValid = false;
      }

      if (!this.form.faculty) {
        this.errors.faculty = 'Seleziona la tua facoltà';
        isValid = false;
      }

      if (!this.form.gender) {
        this.errors.gender = 'Per favore seleziona il tuo genere';
        isValid = false;
      }

      if (!this.form.acceptTerms) {
        this.errors.acceptTerms = 'Accetta le termini e le condizioni per continuare ';
        isValid = false;
      }

      return isValid;
    },
  hideModal() {
      this.$router.push('/')
      this.$refs["my-modal"].hide();
    },
    submitForm() {
      if(this.validateForm()){
        if (this.form.age && this.form.education && this.form.faculty && this.form.gender) {
          axiosPrivate.post('/employees/registrationForm', {
              'employee' : JSON.parse(localStorage.getItem("employee")).id,
              'data' : this.form
            },
            {
              headers: {
                Authorization: "Bearer " + localStorage.getItem("access_token"),
              }
            })
            .then(response => {
              console.log(response.data);
              localStorage.setItem('step', 1)
              this.$refs["my-modal"].show();
            })
            .catch(error => {
              console.error(error);
            });
        } 
      }
}
  }
}
</script>

<style scoped>
.background {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.card {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
  max-width: 400px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.form-group {
  margin-bottom: 20px;
}

label {
}

label {
  margin-right: 20px;
  font-weight: bold;
}

input[type="radio"] {
  margin-right: 5px;
}

button[type="submit"] {
  margin-top: 20px;
  background-color: #b7b7ea;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  padding: 5px 30px 5px 10px;
  border-radius: 5px;
  border: 1px solid #ddd;
  background-color: #fff;
  background-image: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' width='16' height='16'><path d='M8 12.5l5-7h-10l5 7z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 12px;
  font-size: 16px;
  font-weight: 400;
  color: #333;
}
.errors {
  color: red;
  background-color: white;
}

</style>
