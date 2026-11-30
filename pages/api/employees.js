// pages/api/employees.js
import dbConnect from '../../lib/mongodb';
import Employee from '../../models/employee';

export default async function handler(req, res) {
  await dbConnect();

  // GET: Alle Mitarbeiter laden
  if (req.method === 'GET') {
    try {
      const employees = await Employee.find({}).sort({ createdAt: 1 }).lean();
      return res.status(200).json({ success: true, employees });
    } catch (error) {
      console.error('Fehler beim Laden der Mitarbeiter:', error);
      return res.status(500).json({ success: false, error: 'Serverfehler' });
    }
  }

  // POST: Mitarbeiter anlegen/aktualisieren ODER Anwesenheitstage eines Monats setzen
  if (req.method === 'POST') {
    try {
      const { _id, firstName, lastName, personnelNumber, note, isActive, shift, maxMonthlyHours, manualDays, timeMode } = req.body;

      // Teil-Update: nur Anwesenheitstage eines Monats
      if (_id && req.body.presenceMonth) {
        const key = `presence.${req.body.presenceMonth}`;
        const emp = await Employee.findByIdAndUpdate(
          _id,
          { $set: { [key]: Array.isArray(req.body.presenceDays) ? req.body.presenceDays : [] } },
          { new: true }
        );
        return res.status(200).json({ success: true, employee: emp });
      }

      // Teil-Update: nur manuell erfasste Zeiten eines Monats
      if (_id && req.body.manualTimesMonth) {
        const key = `manualTimes.${req.body.manualTimesMonth}`;
        const data = (req.body.manualTimesData && typeof req.body.manualTimesData === 'object') ? req.body.manualTimesData : {};
        const emp = await Employee.findByIdAndUpdate(
          _id,
          { $set: { [key]: data } },
          { new: true }
        );
        return res.status(200).json({ success: true, employee: emp });
      }

      if (!firstName || !firstName.trim()) {
        return res.status(400).json({ success: false, error: 'Vorname ist erforderlich' });
      }

      const payload = {
        firstName: (firstName || '').trim(),
        lastName: (lastName || '').trim(),
        personnelNumber: personnelNumber || '',
        note: note || '',
        shift: ['frueh', 'spaet', 'ganztags'].includes(shift) ? shift : 'ganztags',
        maxMonthlyHours: Number(maxMonthlyHours) || 0,
        timeMode: timeMode === 'manual' ? 'manual' : 'auto',
        manualDays: !!manualDays,
        isActive: isActive !== undefined ? isActive : true
      };

      let employee;
      if (_id) {
        employee = await Employee.findByIdAndUpdate(_id, payload, { new: true });
      } else {
        employee = await Employee.create(payload);
      }

      return res.status(200).json({ success: true, employee });
    } catch (error) {
      console.error('Fehler beim Speichern des Mitarbeiters:', error);
      return res.status(500).json({ success: false, error: 'Serverfehler' });
    }
  }

  // DELETE: Mitarbeiter löschen
  if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      if (!id) {
        return res.status(400).json({ success: false, error: 'ID erforderlich' });
      }
      await Employee.findByIdAndDelete(id);
      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Fehler beim Löschen des Mitarbeiters:', error);
      return res.status(500).json({ success: false, error: 'Serverfehler' });
    }
  }

  return res.status(405).json({ success: false, error: 'Methode nicht erlaubt' });
}
