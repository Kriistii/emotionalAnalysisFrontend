import api from './api.service'

async function postRecording(recording) {
    return api.post(`/employees/newRecording`, {
        recording
    }, {headers: {
        'Content-Type': 'multipart/form-data'
    }})
        .then(response => response.data)
        .catch((err) => console.log(err))
}

export default {
	postRecording
}