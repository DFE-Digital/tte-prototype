const _ = require('lodash')

// version
var v = '/v5/'

module.exports = router => {

  // -----------------
  //  Set closed states 
  // -----------------

  // Closed state - partial
  router.get(v + 'closed-for-registations', (req, res) => {
    const data = req.session.data
    data.closedState = 'Partial'
    res.redirect(v + 'start-id')
  })

  // Closed state - full 
  router.get(v + 'closed-fully', (req, res) => {
    const data = req.session.data
    data.closedState = 'Full'
    res.redirect(v + 'start-id')
  })

  // Closed state - Remove any closed states
  router.get(v + 'start-page', (req, res) => {
    const data = req.session.data
    data.closedState = ''
    res.redirect(v + 'start-id')
  })

  router.get(v + 'registration-status/start-page', (req, res) => {
    const data = req.session.data
    data.closedState = ''
    res.redirect(v + 'start-id')
  })

  // Closed state - Header link 
  router.get(v + 'header-link', function (req, res) {

    let closedState = req.session.data.closedState
  
    if (closedState === 'full') {
        res.redirect(v + 'start-id')
      } else if (closedState === 'partial'){
        res.redirect(v + 'registrations-closed')
      } else {
      res.redirect(v + 'start-id')
    }
  })

    // Closed state - Header link 
    router.get(v + 'registration-status/header-link', function (req, res) {

      let closedState = req.session.data.closedState
    
      if (closedState === 'full') {
          res.redirect(v + 'start-id')
        } else if (closedState === 'partial'){
          res.redirect(v + 'registrations-closed')
        } else {
        res.redirect(v + 'start-id')
      }
    })

    // Sign out link
    router.get(v + 'sign-out', function (req, res) {
      res.redirect(v + 'start-id')
    })

    router.get(v + 'registration-status/sign-out', function (req, res) {
      res.redirect(v + 'start-id')
    })


  // Submitted or changed provider - show correct success message 
  router.get(v + 'submit', (req, res) => {
    var referrer = req.session.data['referrer']

    if(referrer == 'newprovider'){
      res.redirect(v + 'registration-status/registration-status')
    }
    else {
      const data = req.session.data
      data.referrer = 'Submitted'
      res.redirect(v + 'registration-status/registration-status')
    }
  })

  // header links 
  router.get(v + 'route-account', function(req, res){
    var referrer = req.session.data['referrer']
    res.redirect(v + 'registration-status/multiple-registrations')
  })

  router.get(v + 'registration-status/route-account', function(req, res){
    var referrer = req.session.data['referrer']

    res.redirect(v + 'registration-status/multiple-registrations')
  })

// ------------
// Log back in journeys 
// ------------

  // after on login page 

  router.get(v + 'route-returning-to-service', (req, res) => {
    var referrer = req.session.data['referrer']

    if(referrer == 'change-provider'){
      res.redirect(v + 'registration-status/registration-status--scholarship-only')
    }
    else if(referrer == 'successful'){
      res.redirect(v + 'registration-status/registration-status--scholarship-only')
    }
    else if(referrer == 'unsuccessful'){
      res.redirect(v + 'registration-status/registration-status--unsuccessful')
    }
    else if(referrer == 'deferred'){
      res.redirect(v + 'registration-status/registration-status--deferred')
    }
    else if(referrer == 'withdrawn'){
      res.redirect(v + 'registration-status/registration-status--withdrawn')
    }
    else if(referrer == 'certificate'){
      res.redirect(v + 'registration-status/registration-status--passed')
    }
    else {
      res.redirect(v + 'data-stored')
    }
  })

  // ------------
  // From start page
  // ------------

  router.get(v + 'route-course', (req, res) => {
    var choosette = req.session.data['choosette']

    if(choosette == ''){
      res.redirect(v + 'choose-course')
    }
    else {
      res.redirect(v + 'confirm-course')
    }
  })


// ------------
// Registration flow  
// ------------

  // Choose self-fund 
  router.get(v + 'route-self-fund', (req, res) => {
    const data = req.session.data
    data.selffund = 'self-fund'
    data.eligibilityoutcome = 'notfunded'
    res.redirect(v + 'route-course')
  })

  // Pre-select course if come from course page 
  router.get(v + 'send-leader', (req, res) => {
    const data = req.session.data
    data.choosette = 'Embedding inclusive practice for leaders'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'send-teacher', (req, res) => {
    const data = req.session.data
    data.choosette = 'Embedding inclusive practice for teachers'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'reception', (req, res) => {
    const data = req.session.data
    data.choosette = 'Excellence in reception teaching'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'primary-maths', (req, res) => {
    const data = req.session.data
    data.choosette = 'Leading primary mathematics'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'behaviour-culture', (req, res) => {
    const data = req.session.data
    data.choosette = 'Leading behaviour and culture'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'early-years', (req, res) => {
    const data = req.session.data
    data.choosette = 'Early years leadership'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'ehco', (req, res) => {
    const data = req.session.data
    data.choosette = 'Early headship coaching offer'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'executive-leadership', (req, res) => {
    const data = req.session.data
    data.choosette = 'Executive leadership'
    res.redirect(v + 'start-id')
  })
  
  router.get(v + 'headhip', (req, res) => {
    const data = req.session.data
    data.choosette = 'Headship'
    res.redirect(v + 'start-id')
  })
  
  router.get(v + 'literacy', (req, res) => {
    const data = req.session.data
    data.choosette = 'Leading literacy'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'senco', (req, res) => {
    const data = req.session.data
    data.choosette = 'SENCO NPQ'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'senior-leadership', (req, res) => {
    const data = req.session.data
    data.choosette = 'Senior leadership'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'teacher-development', (req, res) => {
    const data = req.session.data
    data.choosette = 'Leading teacher development'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'teaching', (req, res) => {
    const data = req.session.data
    data.choosette = 'Leading teaching'
    res.redirect(v + 'start-id')
  })

  router.get(v + 'route-start-date', (req, res) => {
    var startdatet = req.session.data['startdate']

    if (startdatet == 'I want to start later') {
      res.redirect(v + 'apply-later')
    } 
    else {
      res.redirect(v + 'choose-provider')
    }
  })

  router.post(v + 'route-where-do-you-work', function(req, res){
    var selffund = req.session.data['selffund']

    if (selffund == 'self-fund') {
      res.redirect(v + 'check-answers')
    } else {
      res.redirect(v + 'where-do-you-work')
    }
  })

  router.post(v + 'route-wherework', function(req, res){
    var wheredoyouwork = req.session.data['wheredoyouwork']
    var choosette = req.session.data['choosette']
    
    if (wheredoyouwork == 'No') {
      if (choosette == 'Excellence in reception teaching') {
        res.redirect(v + 'funding/funding-not-available-england')
      }
      else {
        res.redirect(v + 'overseas')
      }
    } else {
      res.redirect(v + 'which-school')
    }
  })

  router.post(v + 'route-overseas', function(req, res){
    var overseasschool = req.session.data['overseasschool']

    if (overseasschool == 'Yes') {
      res.redirect(v + 'which-school')
    } else {
      res.redirect(v + 'funding/funding-not-available-england')
    }
  })

  router.post(v + 'route-which-school', function (req, res){
    var locationt = req.session.data['wheredoyouwork']
    var settingt = req.session.data['whichsetting']
    if(locationt == 'No'){
      res.redirect(v + 'funding/funding-not-available-england')
    }
    else if (settingt == 'State-funded setting') {
      res.redirect(v + 'which-school')
    } 
    else if (settingt == 'Independent learning provider') {
      res.redirect(v + 'which-fe')
    }
    else if (settingt == 'Independent hospital education organisation') {
      res.redirect(v + 'employer')
    }
    else if (settingt == 'Young offender institution') {
      res.redirect(v + 'employer')
    }
    else if (settingt == 'Local authority') {
      res.redirect(v + 'employer')
    }
    else {
      res.redirect(v + 'funding/funding-not-available-setting')
    } 
  })

  router.post(v + 'route-other-funding-outcome', function(req, res){
    var settingt = req.session.data['whichsetting']

    if (settingt == 'Local authority') {
      res.redirect(v + 'funding/funding-eligible')
    } 
    else {
      res.redirect(v + 'funding/funding-inreview')
    }
  })  

// to be able to pinpoint data within selectedWorkplace 
  router.post(v + 'route-funding-outcome', (req, res) => {
    const selectedWorkplaceRaw = req.body.selectedWorkplace;
    let selectedWorkplace = {};

    try {
      selectedWorkplace = JSON.parse(selectedWorkplaceRaw);
    } catch (err) {
      console.error('Invalid JSON in selectedWorkplace:', err);
    }

    // Store in session for Nunjucks {{ data[...] }}
    req.session.data.selectedWorkplace = selectedWorkplace;
     if(selectedWorkplace["TypeOfEstablishment (name)"] == 'Other independent school'){
      res.redirect(v + 'funding/funding-not-available-setting')
    }
    else {
      res.redirect(v + 'funding/funding-eligible')
    }
  });

  router.post(v + 'route-check-funded', function (req, res){
    var eligibilityoutcome = req.session.data['eligibilityoutcome']

    if(eligibilityoutcome == 'notfunded'){
      res.redirect(v + 'funding/how-pay')
    }
    else {
      res.redirect(v + 'course-start')
    }
  })

  router.post(v + 'route-change-provider', function (req, res){
    var changet = req.session.data['changeprovider']

    if(changet == 'no'){
      res.redirect(v + 'registration-status/registration-status')
    }
    else {
      res.redirect(v + 'new-provider')
    }
  })

  /* Skip One Login routes */

  router.get(v + 'route-skip-onelogin-start-id', (req, res) => {
    const data = req.session.data
    res.redirect(v + 'one-login/verify-id/typeof-id')
  })

  router.get(v + 'route-skip-onelogin-end-id', (req, res) => {
    const data = req.session.data
    res.redirect(v + 'one-login/continue-to-service')
  })

  router.get(v + 'route-skip-onelogin-teacherauth', (req, res) => {
    const data = req.session.data
    res.redirect(v + 'teacher-auth/start')
  })

  router.get(v + 'route-skip-onelogin-return', (req, res) => {
    const data = req.session.data
    res.redirect(v + 'returning-to-service')
  })

  router.get(v + 'route-skip-onelogin-start', (req, res) => {
    const data = req.session.data
    res.redirect(v + 'one-login/one-login-start')
  })

}
