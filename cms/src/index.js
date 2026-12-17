'use strict'
module.exports = {
  async bootstrap({strapi}) {
    // Claim the first administrator before the public HTTP listener starts.
    const admins = strapi.service('admin::user')
    if (!(await admins.exists())) {
      const email = (process.env.FIRST_ADMIN_EMAIL || '').trim().toLowerCase()
      const password = process.env.FIRST_ADMIN_PASSWORD || ''
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 16 ||
          Buffer.byteLength(password)>72 || !/[A-Z]/.test(password) ||
          !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
        throw new Error('Empty admin database: supply FIRST_ADMIN_EMAIL and FIRST_ADMIN_PASSWORD (16-72 ASCII characters with uppercase, lowercase and digits).')
      }
      await admins.createFirstAdmin({email,password,firstname:'Site',lastname:'Owner'})
    }
    const wire = strapi.documents('api::wireframe.wireframe')
    const state = strapi.store({type:'core',name:'wireframes',key:'initial-content-v1'})
    if (!await state.get()) {
      if (!await wire.findFirst() && !await wire.findFirst({status:'published'})) {
        await wire.create({status:'published',data:structuredClone(require('./wire-defaults.json'))})
      }
      await state.set({value:true})
    }
  }
}
