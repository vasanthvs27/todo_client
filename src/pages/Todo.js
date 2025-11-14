import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios'
import './Todo.css'
import Alert from '@mui/material/Alert';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const Todo = () => {
    const [todo, setTodo] = useState('');
    const [success, setSuccess] = useState({ state: false, msg: "", type: "" });

    const [todoDb, setTodoDb] = useState([]);
    const getTodo = () => {
        axios.get('http://localhost:3000/posts')
            .then((respone) => {
                setTodoDb(respone.data)
            })
            .catch((err) => {
                console.error(err);
            })
    }

    const postTodo = () => {

        if (todo.trim() === "") {
            setSuccess({
                state: true,
                type: "error",
                msg: "Please fill the box",
            });
            setTimeout(() => setSuccess({ state: false }), 3000);
            return;
        }

        axios.post('http://localhost:3000/posts', { todo })
            .then(() => {
                setTodo('');
                setSuccess({
                    state: true,
                    type: "success",
                    msg: "Todo posted successfully",
                });
                setTimeout(() => setSuccess({ state: false }), 3000);
                getTodo();
            })
            .catch((err) => {
                console.error(err);
            });
    };

    return (
        <div className='todo'>
            <div className='input-box'>
                <Box sx={{ width: 1000, maxWidth: '100%' }} className="inp-but">
                    <TextField
                        fullWidth
                        label="Add Your Todo"
                        value={todo}
                        onChange={(e) => setTodo(e.target.value)}
                        required
                    />
                    <Button variant="contained" className='button' onClick={postTodo}>
                        Add-Todo
                    </Button>
                </Box>

                {success.state && (
                    <div style={{
                        position: "fixed",
                        top: "20px",
                        right: "20px",
                        zIndex: 9999
                    }}>
                        <Alert severity={success.type} variant="filled">
                            {success.msg}
                        </Alert>
                    </div>
                )}

                <div>
                    <ul className='todo-item'>
                        {
                            todoDb.map((val) => (
                                <li>{val.todo}<DeleteIcon/></li>
                            ))
                        }
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default Todo;

