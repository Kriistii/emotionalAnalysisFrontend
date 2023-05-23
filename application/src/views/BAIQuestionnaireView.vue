<template>
    <div class="background">
      <div class="card" style="margin-bottom: 30px;">
        
      <h6 class="text-center">Di seguito troverà una lista dei più comuni sintomi legati all'ansia. Per favore legga attentamente ogni frase e
indichi quanto fastidio ciascun sintomo le ha causato nella scorsa settimana (incluso oggi). Faccia un segno
nello spazio corrispondente a ciascun sintomo.</h6>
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
      name: "BAISQuestionnaireView",
    data() {
      return {
        questions: [
        { text: '1. Intorpidimento o formicolio', answer: null },
        { text: '2. Vampate di calore', answer: null },
        { text: '3. Gambe vacillanti', answer: null },
        { text: '4. Incapacità a rilassarsi', answer: null },
        { text: '5. Paura che qualcosa di molto brutto possa accadere', answer: null },
        { text: '6. Vertigini o sensazioni di stordimento', answer: null },
        { text: '7. Batticuore', answer: null },
        { text: '8. Umore instabile', answer: null },
        { text: '9. Agitazione in tutto il corpo', answer: null },
        { text: '10. Paura di perdere il controllo', answer: null },
        { text: '11. Respiro affannoso', answer: null },
        { text: '12. Paura di morire', answer: null },
        { text: '13. Sentirsi impauriti', answer: null },
        { text: '14. Essere terrorizzati', answer: null },
        { text: '15. Sentirsi Agitati', answer: null },
        { text: '16. Sensazione di Soffocamento', answer: null },
        { text: '17. Mani che tremano', answer: null },
        { text: '18. Dolori intestinali o di stomaco', answer: null },
        { text: '19. Sentirsi svenire', answer: null },
        { text: '20. Sentirsi arrossire', answer: null },
        { text: '21. Sentirsi sudati (non a causa del calore)', answer: null },
    ],
        options: [
          { text: 'Per Niente', value: 1 },
          { text: 'Un po (Non mi ha infastidito molto)', value: 2 },
          { text: 'Abbastanza (Era spiacevole ma potevo sopportarlo)', value: 3 },
          { text: 'Molto (Potevo appena sopportarlo)', value: 4 }
      ]
    }
    },
    async mounted() {
      let step = localStorage.getItem("step")
      if(step != 3) {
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
      const formData = new FormData();
      this.questions.forEach(question => {
        formData.append('question', question.answer);
      });
      formData.append('employee', JSON.parse(localStorage.getItem("employee")).id)
      axiosPrivate.post('/employees/bai', 
        formData
      ,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        }
      }).then(response => {
        console.log(response);
        localStorage.setItem('step', 4)
        this.$router.push('/ders')
        window.scrollTo(0, 0)
      })
      .catch(error => {
        console.error(error);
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
  
  
  
  
  
  
  
  
  