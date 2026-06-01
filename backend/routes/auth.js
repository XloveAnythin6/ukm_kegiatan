const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("../db");

const router = express.Router();

//register
router.post("/register",(req,res)=>{

    const {
        name,
        email,
        password
    } = req.body;

    const hash =
    bcrypt.hashSync(password,10);

    db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,hash],
        (err)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                message:"Register berhasil"
            });

        }
    );

});

//login
router.post("/login",(req,res)=>{

    const {
        email,
        password
    } = req.body;

    db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    (err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        if(result.length===0){

            return res.status(404).json({
                message:"User tidak ditemukan"
            });

        }

            const user = result[0];

            const cocok =
            bcrypt.compareSync(
                password,
                user.password
            );

            if(!cocok){

                return res.status(400).json({
                    message:"Password salah"
                });

            }

            const token =
            jwt.sign(
                {
                    id:user.id
                },
                process.env.JWT_SECRET
            );

            res.json({
                token
            });

        }
    );

});

module.exports = router;