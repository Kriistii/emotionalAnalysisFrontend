import api from './api.service'

async function postRecording(recording) {
    const formData = new FormData();
    formData.append('file', recording, 'original_video.webm')
    return api.post(`/employees/newRecording`, {
        formData
    }, {
        headers: {
        'Content-Type': 'multipart/form-data'
    }},)
        .then(response => response.data)
        .catch((err) => console.log(err))
}

export default {
	postRecording
}