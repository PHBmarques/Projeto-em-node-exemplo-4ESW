const AuthOutput = require('src/Application/DTOs/UserOutput');
const invalidCredentialsException= require('src/Domain/Exceptions/InvalidCredentialException');

class LoginUser{
    constructor(userRepository, jwtProvider){
        this.userRepository= userRepository;
        this.jwtProvider= jwtProvider;
    }

    async execut(input){
        const user = await this.userRepository.findByEmail(input.email);
        
        if(!user){
            throw new invalidCredentialsException('Invalid email or password.');
        }

        const isPasswordValid = await user.comparePassword(input.password);

        if(!isPasswordValid){
            throw new invalidCredentialsException('Invalid email or password.');
        }

        const token= this.jwtProvider.generateToken({ userId: user.id, email: user.email.value});

        return new AuthOutput(token,{
            id: user.id,
            name: user.name,
            email: user.email.value
        });
    }
}

module.exports= LoginUser;