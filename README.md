# @grpc-microservices/protos

gRPC Protocol Buffer 定義檔，供微服務專案使用。

## 安裝

```bash
# 從 GitHub 安裝
npm install github:yourname/grpc-protos
```

## 使用方式

```javascript
const { protos } = require('@grpc-microservices/protos');
const protoLoader = require('@grpc/proto-loader');
const grpc = require('@grpc/grpc-js');

// 載入 Member Service proto
const packageDefinition = protoLoader.loadSync(protos.member, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const memberProto = grpc.loadPackageDefinition(packageDefinition).member;
```

## 包含的服務

- **member.proto** - 會員服務定義
  - CreateMember, GetMember, UpdateMember, DeleteMember, ListMembers

- **order.proto** - 訂單服務定義
  - CreateOrder, GetOrder, UpdateOrder, DeleteOrder, ListOrders

## 版本更新

```bash
# 更新版本
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0

# 提交並推送
git push origin main --tags
```

## License

MIT
