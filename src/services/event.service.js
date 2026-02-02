const EventRepository = require("../repositories/event.repository");

class EventService {
  async createEvent(data) {
    return EventRepository.create(data);
  }

  async getEventById(id) {
    return EventRepository.findById(id);
  }

  async getAllEvents(queryParams) {
    const {
      search,
      page = 1,
      limit = 5,
      sortBy = "createdAt"
    } = queryParams;

    const query = search
      ? { title: { $regex: search, $options: "i" } }
      : {};

    const options = {
      skip: (page - 1) * limit,
      limit: Number(limit),
      sort: { [sortBy]: -1 }
    };

    return EventRepository.findAll(query, options);
  }

  async updateEvent(id, data) {
    return EventRepository.update(id, data);
  }

  async deleteEvent(id) {
    return EventRepository.delete(id);
  }
}

module.exports = new EventService();
