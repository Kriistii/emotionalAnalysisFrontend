<template>
  <div class="background">
    <div class="card" style="margin-bottom: 30px;">
      
    <h5 class="text-center">Seguendo le istruzioni sottoelencate indichi quanto è d’accordo o 
      no con ciascuna delle seguenti affermazioni segnando una X sopra il numero corrispondente.</h5>
    </div>
    <div class="card">
      <form>
        <div v-for="(question, index) in questions" :key="index" class="question-container py-2" :data-question="question.text">
          <div class="field-label">{{ question.text }}</div>
          <div class="option-labels-container">
            <label v-for="option in options" :key="option.value" class="option-label">
              <input type="radio" :name="'question-' + index" :value="option.value" v-model="question.answer" required>
              {{ option.text }}
              <span class="radio-button"></span>
            </label>
          </div>
        </div>
        <div class=" pb-4 mb-4" style="text-align:center">
                <button type="button" @click="submitForm" class="btn btn-primary" style="background-color: #b7b7ea !important; border-color: #b7b7ea; color: white;">Submit</button>
            </div> 
      </form>
    </div>
  </div>
</template>

<script>
import axiosPrivate from 'axios';
export default {
    name: "TASQuestionnaireView",
  data() {
    return {
      questions: [
        { text: '1. Sono spesso confuso circa le emozioni che provo', answer: null },
        { text: '2. Mi è difficile trovare le parole giuste per esprimere i miei sentimenti', answer: null },
        { text: '3. Provo delle sensazioni fisiche che neanche i medici capiscono', answer: null },
        { text: '4. Riesco facilmente a descrivere i miei sentimenti', answer: null },
        { text: '5. Preferisco approfondire i problemi piuttosto che descriverli semplicemente', answer: null },
        { text: '6. Quando sono sconvolto/a non so se sono triste, spaventato/a o arrabbiato/a', answer: null },
        { text: '7. Sono spesso disorientato dalle sensazioni che provo nel mio corpo', answer: null },
        { text: '8. Preferisco lasciare che le cose seguano il loro corso piuttosto che capire perché sono andate in quel modo', answer: null },
        { text: '9. Provo sentimenti che non riesco proprio ad identificare', answer: null },
        { text: '10. E’ essenziale conoscere le proprie emozioni', answer: null },
        { text: '11. Mi è difficile descrivere ciò che provo per gli altri', answer: null },
        { text: '12. Gli altri mi chiedono di parlare di più dei miei sentimenti', answer: null },
        { text: '13. Non capisco cosa stia accadendo dentro di me', answer: null },
        { text: '14. Spesso non so perché mi arrabbio', answer: null },
        { text: '15. Con le persone preferisco parlare delle cose di tutti i giorni piuttosto che delle loro emozioni', answer: null },
        { text: '16. Preferisco vedere spettacoli leggeri piuttosto che spettacoli a sfondo psicologico', answer: null },
        { text: '17. Mi è difficile rilevare i miei sentimenti più profondi anche agli amici più intimi', answer: null },
        { text: '18. Riesco a sentirmi vicino a una persona, anche se ci capita di stare in silenzio', answer: null },
        { text: '19. Trovo che l’esame dei miei sentimenti mi serve a risolvere i miei problemi personali', answer: null },
        { text: '20. Cercare significati nascosti in films o commedie distoglie dal piacere dello spettacolo', answer: null }
      ],
      options: [
        { text: 'non sono per niente d’accordo', value: 1 },
        { text: 'non sono molto d’accordo', value: 2 },
        { text: 'non sono ne’ d’accordo ne’ in disaccordo', value: 3 },
        { text: 'sono d’accordo in parte', value: 4 },
        { text: 'sono completamente d’accordo', value: 5 }]
      }
  },
  mounted() {
      let step = localStorage.getItem("step");
      if(step != 1) {
        this.$router.push('/')
      }
  },
  methods: {
    submitForm() {
      let incompleteQuestions = [];
      this.questions.forEach(question => {
        if (!question.answer) {
          incompleteQuestions.push(question);
        }
      });

      if (incompleteQuestions.length > 0) {
        // display error message and highlight missing questions in red
        alert('Si prega di completare tutte le domande in rosso.');

        incompleteQuestions.forEach(question => {
          const questionContainer = document.querySelector(`[data-question="${question.text}"]`);
          if (questionContainer) {
            questionContainer.classList.add('missing-answer');
          }
        });
        window.scrollTo(0, 0)
        return;
      }

      // all questions are answered, submit the form
      const formData = new FormData();
      this.questions.forEach(question => {
        formData.append('question', question.answer);
      });
      formData.append('employee', JSON.parse(localStorage.getItem("employee")).id)
      axiosPrivate.post('/employees/tas', 
        formData
      ,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        }
      }).then(response => {
        console.log(response);
        localStorage.setItem('step', 2)
        this.$router.push('/bdi')
        window.scrollTo(0, 0)
      })
      .catch(error => {
        console.error(error);
        alert(error)
        // handle error response from backend
      });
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


.question-container.missing-answer .field-label {
  color: red;
}



</style>








