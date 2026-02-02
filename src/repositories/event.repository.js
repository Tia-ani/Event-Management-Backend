const Event = require("../models/event.model");

class EventRepository {
  create(data) {
    return Event.create(data);
  }

  findById(id) {
    return Event.findById(id);
  }

  findAll(query, options) {
    return Event.find(query)
      .skip(options.skip)
      .limit(options.limit)
      .sort(options.sort);
  }

  update(id, data) {
    return Event.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id) {
    return Event.findByIdAndDelete(id);
  }
}

module.exports = new EventRepository();
