import React, { useEffect, useState } from 'react'
import Spinner from './Spinner'

export default function Quiz() {
    const [ready, setReady] = useState(false)
    const [question_no, setQuestionNo] = useState(5)
    const [difficulty, setDifficulty] = useState('easy')
    const [category, setCategory] = useState(9)
    const [field,setField] = useState("General Knowledge")
    // const [type, setType] = useState('mcq')
    const [qn, setQn] = useState(0)
    const [data, setData] = useState(null)
    const [selected, setSelected] = useState("")
    const [finalScore, setFinalScore] = useState(0)
    const [feedback, setFeedback] = useState("")
    const[notice,setNotice] = useState(false)

    const categories = [
    { "id": 9, "name": "General Knowledge" },
    { "id": 10, "name": "Entertainment: Books" },
    { "id": 11, "name": "Entertainment: Film" },
    { "id": 12, "name": "Entertainment: Music" },
    { "id": 13, "name": "Entertainment: Musicals & Theatres" },
    { "id": 14, "name": "Entertainment: Television" },
    { "id": 15, "name": "Entertainment: Video Games" },
    { "id": 16, "name": "Entertainment: Board Games" },
    { "id": 17, "name": "Science & Nature" },
    { "id": 18, "name": "Science: Computers" },
    { "id": 19, "name": "Science: Mathematics" },
    { "id": 20, "name": "Mythology" },
    { "id": 21, "name": "Sports" },
    { "id": 22, "name": "Geography" },
    { "id": 23, "name": "History" },
    { "id": 24, "name": "Politics" },
    { "id": 25, "name": "Art" },
    { "id": 26, "name": "Celebrities" },
    { "id": 27, "name": "Animals" },
    { "id": 28, "name": "Vehicles" },
    { "id": 29, "name": "Entertainment: Comics" },
    { "id": 30, "name": "Science: Gadgets" },
    { "id": 31, "name": "Entertainment: Japanese Anime & Manga" },
    { "id": 32, "name": "Entertainment: Cartoon & Animations" }
  ]

    const getQuestions = async () => {
        const url = `https://opentdb.com/api.php?amount=${question_no}&category=${category}&difficulty=${difficulty}&type=multiple&encode=url3986`
        let response = await fetch(url)
        response = await response.json()
        if (response) {
            for (let i = 0; i < response.results.length; i++) {
                response.results[i].question = decodeURIComponent(response.results[i].question);
                response.results[i].correct_answer = decodeURIComponent(response.results[i].correct_answer);
                for (let j = 0; j < response.results[i].incorrect_answers.length; j++) {
                    response.results[i].incorrect_answers[j] = decodeURIComponent(response.results[i].incorrect_answers[j]);

                }
                response.results[i].shuffled_options = shuffleOptions(response.results[i].correct_answer, response.results[i].incorrect_answers);
            }
            setData(response.results);
            console.log(response.results)
        }
    }
    function shuffleOptions(correct, incorrect) {
        const options = [correct, ...incorrect];
        return options.sort(() => Math.random() - 0.5);
    }
    const checkAnswer = (correct, sel) => {
        if(selected===""){
            setFeedback("Please select some option before locking ! ")
            setNotice(true)
            return;
        }
        if (correct === sel) {
            setFinalScore(finalScore + 1)
            setSelected("")
            setFeedback(`You got it Right ! ${correct} is the Correct answer  `)
            // alert("You got it Right ! ")
            setNotice(true)
        }
        else {
            setSelected("")
            setFeedback(`You got it Wrong ! , ${correct} is the Correct Answer.`)
            // alert("Wrong Answer !")
            setNotice(true)
        }
        setQn(qn + 1)

    }

    const startAgain = ()=>{
        setFinalScore(0)
        setQn(0)
        setData(null)
        setReady(false)
        setCategory(9)
        setField("General Knowledge")
    }

    useEffect(() => {
        if (ready) {
            const cat_name = categories.filter((item)=>item.id===Number(category))[0].name
            setField(cat_name)
            getQuestions()
        }
    }, [ready])
    return (
        <div>
            {notice?
            <div style={{position:'fixed',width:'100vw',height:'100vh',backgroundColor:'rgba(70, 217, 22, 0.21)'}}>

            <div className="notice-box">
                {feedback}
                <br />
                <button className='btn btn-danger' onClick={()=>setNotice(false)}>Continue</button>
            </div>
            </div>
            :null}
            <h1 style={{ borderBottom: '2px solid purple', boxShadow: '0 0 5px green', padding: '10px 0', background: 'linear-gradient(to right,purple,white)' }}><i class="fa-solid fa-clipboard-question"></i> Quiz App</h1>
            {
                ready ?
                    ((!data) ? <>
                        <Spinner />
                    </>
                        : (qn<data.length ?
                        <div className='quiz-container'>
                            <p className="question-style">
                                <p style={{ fontSize: '0.8rem', background: 'linear-gradient(to right,white,rgba(197, 115, 115, 1))',borderRadius:'10px',padding:'5px 0',color:'rgba(92, 77, 156, 1)',fontWeight:'bold' }}>Category:{field} | Difficulty : {difficulty}  </p>
                                <p style={{ fontSize: '1.2rem', background: 'linear-gradient(to right,white,rgb(80, 235, 127))',borderRadius:'10px' }}>Question No : {qn + 1} </p>
                                <p>{data[qn].question}</p>
                            </p>
                            {
                                data[qn].shuffled_options.map((option, index) => (
                                    <div className='options-style'>
                                        <input checked={selected === option} id={index} key={index} type="radio" name='qn-option' onChange={() => setSelected(option)} />
                                        <label htmlFor={index}>{option}</label>
                                        <br />
                                    </div>
                                ))


                            }
                            {/* <p>{selected}</p> */}
                            <div className="foot-box">
                                <span >Score : {finalScore}</span>
                                <button onClick={() => checkAnswer(data[qn].correct_answer, selected)} className='btn btn-success'><i class="fa-solid fa-lock"></i> Lock Answer</button>
                            </div>

                        </div>:
                        <div className="settings-container">
                            <p className='question-style'>Your Final Score is : {finalScore}</p>
                            <br />
                            <p className='question-style'>Quiz App Made with 💖 by Piyush Chavan</p>
                            <br />
                            <p style={{fontSize:'1rem',fontWeight:'bold'}}>Version 1.0.0
                                <br />
                                2025 @Copyright All rights reserved.
                            </p>
                            <button onClick={()=>startAgain()} className='btn btn-secondary'>Start a New Quiz</button>
                        </div>
                        )
                    )
                    :
                    <>
                    <div className='settings-container'>
                        <div className="input-group mb-3">
                            <label className="input-group-text" htmlFor="inputGroupSelect01">Number of Questions</label>
                            <select onChange={(e) => setQuestionNo(e.target.value)} name="question_no" defaultValue={5} className="form-select" id="inputGroupSelect01">
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="15">15</option>
                                <option value="20">20</option>
                            </select>
                        </div>
                        <br />
                        <div className="input-group mb-3">
                            <label className="input-group-text" htmlFor="inputGroupSelect02">Difficulty</label>
                            <select onChange={(e) => setDifficulty(e.target.value)} name="difficulty" defaultValue={'easy'} className="form-select" id="inputGroupSelect02">
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                        <div className="input-group mb-3">
                            <label className="input-group-text" htmlFor="inputGroupSelect03">Category</label>
                            <select onChange={(e) => {setCategory(e.target.value);}} name="category"  className="form-select" id="inputGroupSelect03">
                                {categories.map((item)=>
                                <option value={item.id}>{item.name}</option>
                                )}
                            </select>
                        </div>
                        <button onClick={() => setReady(true)} className='btn btn-warning'><i class="fa-solid fa-circle-play"></i> Start Quiz</button>

                    </div>
                    <div className="settings-container" style={{textAlign:'start'}}>
                        <ul>
                            <li>Take a Quiz and Challenge yourself and gain some interesting Knowledge ⭐</li>
                            <li>This app will provide you millions of different question randomly from the topic you selected 🧾</li>
                            <li>Each time new and fresh questions to Challenge You 🫵</li>
                        </ul>
                    </div>
                    <div className="settings-container" style={{textAlign:'start'}}>
                        <p className='question-style' style={{fontSize:'1.6rem'}}>Quiz App Made with 💖 by Piyush Chavan</p>
                            <br />
                            <p style={{fontSize:'1rem',fontWeight:'bold'}}>Version 1.0.0
                                <br />
                                @2025 Copyright All rights reserved.
                            </p>
                    </div>
                    </>
            }
        </div>
    )
}
