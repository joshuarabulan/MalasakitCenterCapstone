const db = require('../config/db'); 
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb('Error: Images, PDFs, and Documents only!');
    }
  }
});


exports.createReportPatient = (req, res) => {
    const { fullName, phoneNumber, address, concerns } = req.body;

    const sql = `INSERT INTO patients (full_name, phone_number, address, concerns) VALUES (?, ?, ?, ?)`;
    db.query(sql, [fullName, phoneNumber, address, concerns], (err, result) => {
        if (err) {
            console.error('Database Insert Error:', err);
            return res.status(500).send('Database Error');
        }
        console.log('Patient Record Inserted:', result.insertId);
        res.redirect('/patient/dashboard');
    });
} //pag create reports

exports.updateReportPatient = (req, res) => {
    const { id, fullName, phoneNumber, address, concerns } = req.body;

    const sql = `UPDATE patients SET full_name = ?, phone_number = ?, address = ?, concerns = ? WHERE id = ?`;
    db.query(sql, [fullName, phoneNumber, address, concerns, id], (err, result) => {
        if (err) {
            console.error('Error updating patient:', err);
            return res.json({ success: false, message: 'Database error' });
        }
        res.json({ success: true });
    });
} 

  exports.getPatients = (req, res) => {

    if (!req.session.user || req.session.user.role !== 'Admin') {
      return res.redirect('/');
    }
    
      const query = 'SELECT * FROM requests ORDER BY created_at DESC';

      db.query(query, (err, results) => {
          if (err) {
              console.error('Error fetching patients:', err);
              return res.status(500).send('Internal Server Error');
          }

          res.render('admin/patient', { patients: results });
      });
  };

//pag kuha dun sa reports para sa table


exports.updateStatus = (req, res) => {
    const { id, status } = req.body;
    
    if (!id || !status) {
        return res.status(400).json({ success: false, message: "Missing required fields!" });
    }

    const query = "UPDATE patients SET status = ? WHERE id = ?";
    db.query(query, [status, id], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ success: false, message: "Database error!" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Patient not found!" });
        }

        res.json({ success: true, message: "Status updated successfully!" });
    });
}; //update nanaman potangina


// Delete a patient by ID
exports.deletePatient = (req, res) => {
    const { id } = req.params; // Get the patient id from URL

    const query = 'DELETE FROM patients WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({ success: false, message: "Failed to delete patient!" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Patient not found!" });
        }
        res.json({ success: true, message: "Patient deleted successfully!" });
    });
}

// // Get all patients

exports.createMedicalAssistant = (req, res) => {
  if (!req.session.user) {
    return res.redirect('/login');
  }

  upload.single('document')(req, res, function (err) {
    if (err) {
      console.error('Upload error:', err);
      return res.status(400).json({ success: false, message: err });
    }

    const {
      fullname,
      contact_number,
      email,
      birthdate,
      occupation,
      nationality,
      civil_status,
      income,
      med_assistance,
      concern
    } = req.body;

    const documentPath = req.file ? req.file.filename : null;

    const sql = `
      INSERT INTO requests 
        (user_id, fullname, contact_number, email, birthdate, occupation, nationality, civil_status, income, med_assistance, concern, document_path)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // Fixed: Pass SQL string first, then values array, then callback
    db.query(
      sql, // SQL query string
      [    // Values array
        req.session.user.id,
        fullname,
        contact_number,
        email,
        birthdate,
        occupation,
        nationality,
        civil_status,
        income,
        med_assistance,
        concern,
        documentPath
      ],
      (err, result) => {
        if (err) {
          console.error('Error saving request:', err);
          return res.status(500).json({ success: false, message: 'Database error' });
        }

        return res.json({ success: true, message: 'Request submitted successfully!' });
      }
    );
  });
};