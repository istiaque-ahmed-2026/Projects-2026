package com.craftcycle;

import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.io.*;

public class BecomeSellerPage extends JFrame {
    private JTextField nameField, phoneField, emailField, shopField;
    private JButton submitButton;

    public BecomeSellerPage() {
        setTitle("Become a Seller");
        setSize(350, 300);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        setLayout(new GridLayout(5, 2, 8, 8));

        add(new JLabel("Name:"));
        nameField = new JTextField();
        add(nameField);

        add(new JLabel("Phone:"));
        phoneField = new JTextField();
        add(phoneField);

        add(new JLabel("Email:"));
        emailField = new JTextField();
        add(emailField);

        add(new JLabel("Shop Name:"));
        shopField = new JTextField();
        add(shopField);

        submitButton = new JButton("Submit");
        add(submitButton);
        add(new JLabel()); // empty cell

        submitButton.addActionListener(new ActionListener() {
            public void actionPerformed(ActionEvent e) {
                saveSellerInfo();
            }
        });
    }

    private void saveSellerInfo() {
        String name = nameField.getText().trim();
        String phone = phoneField.getText().trim();
        String email = emailField.getText().trim();
        String shop = shopField.getText().trim();
        if (name.isEmpty() || phone.isEmpty() || email.isEmpty() || shop.isEmpty()) {
            JOptionPane.showMessageDialog(this, "Please fill all fields.", "Error", JOptionPane.ERROR_MESSAGE);
            return;
        }
        try (FileWriter fw = new FileWriter("seller.txt", true);
             BufferedWriter bw = new BufferedWriter(fw);
             PrintWriter out = new PrintWriter(bw)) {
            out.println(name + "," + phone + "," + email + "," + shop);
            JOptionPane.showMessageDialog(this, "Information saved!", "Success", JOptionPane.INFORMATION_MESSAGE);
            dispose();
        } catch (IOException ex) {
            JOptionPane.showMessageDialog(this, "Error saving information.", "Error", JOptionPane.ERROR_MESSAGE);
        }
    }
}
