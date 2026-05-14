export default ({ env }) => ({
  upload: {
    config: {
      provider: "@charlesshook/strapi-upload-provider-minio",
      providerOptions: {
        endPoint: env("MINIO_ENDPOINT"),
        port: env("MINIO_PORT"),
        useSSL: false,
        accessKey: env("MINIO_ACCESS_KEY"),
        secretKey: env("MINIO_SECRET_KEY"),
        baseUrl: env("MINIO_BASE_URL"),
        params: {
          bucket: env("MINIO_BUCKET"),
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});
