// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'], // 这里已经内置 expo-router 支持
    plugins: [
      'react-native-worklets/plugin', // 一定放在最后
    ],
  };
};