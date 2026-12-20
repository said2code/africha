<?php

    require_once 'mail.php';

    
    
    if (isset($_POST["email"]) && isset($_POST["message"]) && isset($_POST["name"])){
        
        $email = filter_var($_POST["email"] , FILTER_VALIDATE_EMAIL);
        $message = filter_var($_POST['message'] , FILTER_SANITIZE_SPECIAL_CHARS);
        $name = filter_var($_POST["name"] , FILTER_SANITIZE_STRING);
        //Content
        $mail->isHTML(true);                                  //Set email format to HTML
        $mail->Subject = 'رسالة جديدة من افرشة';
        $mail->Body    = "africha : <br>" . 'email : ' . $email . '<br>message : ' . $message . '<br>name : ' . $name;
        $mail->AltBody = "africha : <br>" . 'email : ' . $email . '<br>message : ' . $message . '<br>name : ' . $name;
        
    
        if ($mail->send()) {
            echo 'yes';
        }else{
            echo 'no';
        }
    } else {
        echo 'error';
    }
