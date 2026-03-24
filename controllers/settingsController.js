exports.getSettingsPage = (req, res) => {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/login');
    }
  
    res.render('settings', { user });
  };

exports.updateSettings = (req, res) => {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/login');
    }
  
    req.flash('success', 'Settings updated successfully!');
    res.redirect('/settings');
  };

exports.getNotifications = (req, res) => {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/login');
    }
  
    const notifications = [
      { id: 1, message: 'Your profile has been updated.' },
      { id: 2, message: 'New feedback received.' }
    ];
  
    res.render('notifications', { user, notifications });
  };

exports.updateNotifications = (req, res) => {
    const user = req.session.user;
    if (!user) {
      return res.redirect('/login');
    }
  
    req.flash('success', 'Notification settings updated successfully!');
    res.redirect('/settings/notifications');
  };

  
  