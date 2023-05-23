<template>
    <div class="background">
      <div class="card" style="margin-bottom: 30px;">
        
      <h6 class="text-center">Le verranno ora presentate delle affermazioni che riguardano alcuni aspetti del suo modo di vivere le emozioni e i
        sentimenti. Prendendo come riferimento gli ultimi mesi, segnali, per ciascuna, la frequenza con la quale
        l'affermazione si adatta alla sua condizione, usando la seguente scala:</h6>
      </div>
      <div class="card" style="margin-bottom: 30px;">
        <h6 class="text-center">
            Mai = 0-10% delle volte<br>
            Qualche volta = 11-35% delle volte <br>
            Circa la metà delle volte = 36-65% delle volte<br>
            La maggior parte delle volte = 66-90% delle volte<br>
            Sempre = 91-100% delle volte
        </h6>
      </div>
      <div class="card">
        <form>
          <div v-for="(question, index) in questions" :key="index" class="question-container  py-2" :data-question="question.text">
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
      name: "DERSQuestionnaireView",
    data() {
      return {
        questions: [
            { text: '1. Distinguo le mie emozioni', answer: null },
            { text: '2. Presto attenzione a ciò che provo', answer: null },
            { text: '3. Sento che le emozioni mi travolgono e sono fuori dal mio controllo', answer: null },
            { text: '4. Non ho idea di come mi sento', answer: null },
            { text: '5. Ho difficoltà a capire il significato dei miei sentimenti', answer: null },
            { text: '6. Sono attento ai miei sentimenti', answer: null },
            { text: '7. So esattamente quello che sto provando', answer: null },
            { text: '8. Do importanza a quello che sto provando', answer: null },
            { text: '9. Sono confusa/o rispetto a ciò che sto provando', answer: null },
            { text: '10. Quando sono turbata/o, riconosco le miei emozioni', answer: null },
            { text: '11. Quando sono turbata/o, mi arrabbio con me stessa/o perchè mi sento così', answer: null },
            { text: '12. Quando sono turbata/o, mi imbarazza sentirmi così', answer: null },
            { text: '13. Quando sono turbata/o, ho difficoltà a portare a termine il mio lavoro', answer: null },
            { text: '14. Quando sono turbata/o, perdo il controllo', answer: null },
            { text: '15. Quando sono turbata/o, credo che rimarrò così a lungo', answer: null },
            { text: '16. Quando sono turbata/o, credo che finirò col sentirmi molto depressa/o', answer: null },
            { text: '17. Quando sono turbata/o, credo che i miei sentimenti siano validi e importanti', answer: null },
            { text: '18. Quando sono turbata/o, ho difficoltà a prestare attenzione ad altre cose', answer: null },
            { text: '19. Quando sono turbata/o, mi sento fuori controllo', answer: null },
            { text: '20. Quando sono turbata/o, riesco sempre a fare le mie cose', answer: null },
            { text: '21. Quando sono turbata/o, mi vergogno di me stessa/o per il fatto sentirmi così', answer: null },
            { text: '22. Quando sono turbata/o, so che alla fine riesco a trovare un modo per sentirmi meglio', answer: null },
            { text: '23. Quando sono turbata/o, mi sento debole', answer: null },
            { text: '24. Quando sono turbata/o, mi sembra di non potere rispondere delle mie azioni', answer: null },
            { text: '25. Quando sono turbata/o, mi sento colpevole per sentirmi così', answer: null },
            { text: '26. Quando sono turbata/o, ho difficoltà a concentrarmi', answer: null },
            { text: '27. Quando sono turbata/o, ho difficoltà a controllare i miei comportamenti', answer: null },
            { text: '28. Quando sono turbata/o, credo che non ci sia niente che possa farmi stare meglio', answer: null },
            { text: '29. Quando sono turbata/o, mi irrito con me stessa/o per il fatto di sentirmi così', answer: null },
            { text: '30. Quando sono turbata/o, comincio a sentirmi molto dispiaciuta/o per me stessa/o', answer: null },
            { text: '31. Quando sono turbata/o, credo che crogiolarmi in quello stato sia tutto ciò che posso fare', answer: null },
            { text: '32. Quando sono turbata/o, perdo il controllo sui miei comportamenti', answer: null },
            { text: '33. Quando sono turbata/o, ho difficoltà a pensare ad altro', answer: null },
            { text: '34. Quando sono turbata/o, mi prendo del tempo per capire cosa sto provando', answer: null },
            { text: '35. Quando sono turbata/o, mi ci vuole molto tempo per capire cosa sto provando', answer: null },
            { text: '36. Quando sono turbata/o, sembra che le mie emozioni mi travolgano', answer: null }],
        options: [
          { text: 'mai', value: 1 },
          { text: 'qualche volta', value: 2 },
          { text: 'circa la meta delle volte', value: 3 },
          { text: 'la maggior parte delle volte', value: 4 },
          { text: 'sempre', value: 5 }]
        }
    },
    async mounted() {
      let step = localStorage.getItem("step")
      if(step != 4) {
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
      axiosPrivate.post('/employees/ders', 
        formData
      ,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        }
      }).then(response => {
        console.log(response);
        localStorage.setItem('step', 5)
        this.$router.push('/panas')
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
  
  
  
  
  
  
  
  
  