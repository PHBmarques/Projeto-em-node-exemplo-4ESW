class ITokenBlackListRepository{
    async add(token, expirationDate){throw new Error('Meyhod "add" must be implemented.');}
    async exists(token){throw new Error('Method "exists" must be implemented.');}
}
module.exports= ITokenBlackListRepository;