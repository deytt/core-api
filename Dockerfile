FROM node:12

WORKDIR /root

COPY package.json .

RUN npm install

COPY . .

CMD [ "npm", "run", "dev" ]