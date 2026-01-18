const actionCodeSettings = {
    url: 'https://boxes-14c40.firebaseapp.com/emailSignInLink',
    handleCodeInApp: true,
    iOS: {
      bundleId: 'com.sikev.boxes',
    },
    android: {
      packageName: 'com.sikev.boxes',
      installApp: true,
      minimumVersion: '12',
    },
    dynamicLinkDomain: 'boxes.page.link'
};

export default actionCodeSettings;