const EventService = require("../services/event.service");

class EventController {
  async create(req, res, next) {
    try {
      const event = await EventService.createEvent(req.body);
      res.status(201).json(event);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const events = await EventService.getAllEvents(req.query);
      res.json(events);
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const event = await EventService.getEventById(req.params.id);
      res.json(event);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const event = await EventService.updateEvent(req.params.id, req.body);
      res.json(event);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await EventService.deleteEvent(req.params.id);
      res.json({ message: "Event deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new EventController();
