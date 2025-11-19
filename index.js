const path = require('path');

module.exports = {
  protos: {
    member: path.join(__dirname, 'member.proto'),
    order: path.join(__dirname, 'order.proto')
  },

  version: require('./package.json').version,

  getProto(serviceName) {
    if (!this.protos[serviceName]) {
      throw new Error(`Proto not found for service: ${serviceName}`);
    }
    return this.protos[serviceName];
  },

  listServices() {
    return Object.keys(this.protos);
  }
};
