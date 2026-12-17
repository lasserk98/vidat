import { exportFile } from 'quasar'

import utils from '~/libs/utils.js'
import { useConfigurationStore } from '~/store/configuration.js'
import { useMainStore } from '~/store/index.js'

export const useConfiguration = () => {
  const configurationStore = useConfigurationStore()
  const mainStore = useMainStore()

  // importConfig applies object, action and skeleton data one after another, so a
  // validation failure midway would leave a half-applied configuration. Roll back instead.
  const importConfigAtomically = (data) => {
    const snapshot = JSON.parse(JSON.stringify(configurationStore.exportConfig()))
    try {
      configurationStore.importConfig(data)
    } catch (e) {
      configurationStore.importConfig(snapshot)
      throw e
    }
  }

  const loadConfigFromFile = () => {
    utils
      .importFile()
      .then((file) => {
        importConfigAtomically(JSON.parse(file))
        utils.notify('Configuration loaded successfully!', 'positive')
        mainStore.drawer = false
      })
      .catch((e) => {
        utils.notify(`Could not load config: ${e}`, 'negative')
      })
  }

  return {
    handleLoad: () => {
      utils.confirm('Are you sure to load? This would override the configuration!').onOk(loadConfigFromFile)
    },
    handleSave: () => {
      utils.prompt('Save', 'Enter configuration filename for saving', 'config').onOk((filename) => {
        const data = configurationStore.exportConfig()
        const file = new Blob([JSON.stringify(data)], { type: 'text/plain' })
        exportFile(filename + '.json', file)
        mainStore.drawer = false
      })
    }
  }
}
