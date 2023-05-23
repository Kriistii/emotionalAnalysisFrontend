<template>
    <div class="background">
      <div class="card" style="margin-bottom: 30px;">
        
      <h6 class="text-center">Qui di seguito troverà una lista di termini che descrivono differenti modi di sentirsi. Legga ognuna delle seguenti parole e indichi in che misura si è sentita/o oggi.
</h6>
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
      name: "SecondPANASView",
    data() {
      return {
        questions: [
        
    {text: 'Attenta/o (1)', answer: null},
    {text: 'Orgogliosa/o (2)', answer: null},
    {text: 'Turbata/o (3)', answer: null},
    {text: 'Entusiasta (4)', answer: null},
    {text: 'Forte (5)', answer: null},
    {text: 'Vergogna (6)', answer: null},
    {text: 'Irritabile (7)', answer: null},
    {text: 'Determinata/o (8)', answer: null},
    {text: 'Colpevole (9)', answer: null},
    {text: 'Attiva/o (10)', answer: null},
    {text: 'Ispirata/o (11)', answer: null},
    {text: 'Spaventata/o (12)', answer: null},
    {text: 'Nervosa/o (13)', answer: null},
    {text: 'Interessata/o (14)', answer: null},
    {text: 'Eccitata/o (15)', answer: null},
    {text: 'Agitata/o (16)', answer: null},
    {text: 'Impaurita/o (17)', answer: null},
    {text: 'Concentrata/o (18)', answer: null},
    {text: 'Ostile (19)', answer: null},
    {text: 'Angosciata/o (20)', answer: null}

],
        options: [
          { text: 'pochissimo', value: 1 },
          { text: 'poco ', value: 2 },
          { text: 'moderatamente', value: 3 },
          { text: 'molto', value: 4 },
          { text: 'moltissimo', value: 5 }]
        }
    },
    async mounted() {
      let step = localStorage.getItem("step");
      if(step != 9) {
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
      axiosPrivate.post('/employees/secondPanas', 
        formData
      ,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        }
      }).then(response => {
        console.log(response);
        localStorage.setItem('step', 10)
        this.$router.push('/')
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
  
  
  
  
  
  
  
  
  