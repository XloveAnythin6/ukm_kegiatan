const express = require("express");

const db = require("../db");

const auth =
require("../middleware/auth");

const router =
express.Router();

//get method
router.get("/",auth,(req,res)=>{

    db.query(
        "SELECT * FROM kegiatan",
        (err,result)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(result);

        }
    );

});

//post method
router.post("/",auth,(req,res)=>{

    const {
        nama_kegiatan,
        tanggal,
        lokasi
    } = req.body;

    db.query(
        "INSERT INTO kegiatan(nama_kegiatan,tanggal,lokasi) VALUES(?,?,?)",
        [
            nama_kegiatan,
            tanggal,
            lokasi
        ],
        (err)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                message:"Data berhasil ditambah"
            });

        }
    );

});

module.exports = router;