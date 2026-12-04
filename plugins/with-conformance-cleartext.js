const { withAndroidManifest } = require('expo/config-plugins')

// Mobile conformance builds point the app at a plain-HTTP stub backend on the
// emulator host. Release builds block cleartext traffic, so this plugin allows
// it only when EXPO_CONFORMANCE_BUILD=1; every other build is unchanged.
module.exports = function withConformanceCleartext(config) {
  if (process.env.EXPO_CONFORMANCE_BUILD !== '1') {
    return config
  }

  return withAndroidManifest(config, (manifestConfig) => {
    const application = manifestConfig.modResults.manifest.application?.[0]

    if (application) {
      application.$['android:usesCleartextTraffic'] = 'true'
    }

    return manifestConfig
  })
}
